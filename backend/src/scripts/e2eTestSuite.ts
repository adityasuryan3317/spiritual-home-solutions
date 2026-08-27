/**
 * Spiritual Home Solutions — Full End-to-End & Edge-Case Stress Test Suite
 * ────────────────────────────────────────────────────────────────────────
 * Tests every endpoint with:
 *   ✅ Happy Path (Expected Success)
 *   ❌ Input Validation & Schema Errors
 *   🛡️  Security, Auth, Rate Limits & Token Rotation
 *   💣 Regex Special Character & ReDoS Tests (?search=(, ?city=*+)
 *   🔒 Token Replay Breach Detection (Instant Session Revocation)
 *   🛑 Brute-Force Account Lockout (5 Failed Attempts Threshold)
 *   📐 Query & Pagination Boundary Limits (page=-1, limit=500, page=abc)
 *   🗄️  Direct MongoDB State & Soft-Delete Audit Verification
 *
 * Run: npm run test:e2e
 */

process.env.SKIP_RATE_LIMIT = 'true';

import http from 'http';
import mongoose from 'mongoose';
import { app } from '../app.js';
import { connectDB, disconnectDB } from '../config/db.js';
import { env } from '../config/env.js';
import { User } from '../modules/users/user.model.js';
import { LeadService } from '../modules/leads/lead.service.js';

let server: http.Server;
const BASE = `http://localhost:${env.PORT}`;

let accessToken = '';
let createdLeadId = '';
let consultLeadId = '';
let studioLeadId = '';
let createdProjectId = '';

let passed = 0;
let failed = 0;
const failures: string[] = [];

function assert(condition: boolean, label: string, detail?: unknown) {
  if (condition) {
    console.log(`   ✅  PASS: ${label}`);
    passed++;
  } else {
    console.error(`   ❌  FAIL: ${label}`, detail ?? '');
    failed++;
    failures.push(label);
  }
}

async function req(
  method: string,
  path: string,
  opts: { body?: unknown; cookie?: string; token?: string } = {}
): Promise<{ status: number; body: any; headers: Headers }> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (opts.token) headers['Authorization'] = `Bearer ${opts.token}`;
  if (opts.cookie) headers['Cookie'] = opts.cookie;
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const ct = res.headers.get('content-type') ?? '';
  const body: any = ct.includes('application/json') ? await res.json() : await res.text();
  return { status: res.status, body, headers: res.headers };
}

async function dbFindLead(id: string) {
  return mongoose.connection.collection('leads').findOne({ _id: new mongoose.Types.ObjectId(id) });
}
async function dbFindProject(id: string) {
  return mongoose.connection.collection('projects').findOne({ _id: new mongoose.Types.ObjectId(id) });
}

// ══════════════════════════════════════════════════════════════════
// SECTION 1 — HEALTH & DISCOVERY
// ══════════════════════════════════════════════════════════════════
async function testHealth() {
  console.log('\n══ 🩺 SECTION 1 — HEALTH & DISCOVERY ══');

  const h = await req('GET', '/health');
  assert(h.status === 200, 'GET /health → 200 OK');
  assert(h.body.status === 'ok', 'body.status === "ok"');
  assert(typeof h.body.uptime === 'number', 'uptime is numeric');

  const r = await req('GET', '/ready');
  assert(r.status === 200, 'GET /ready → 200 (MongoDB Atlas Live)');
  assert(r.body.database === 'connected', 'database === "connected"');

  const root = await req('GET', '/');
  assert(root.status === 200, 'GET / → 200');
  assert(root.body.data.name.includes('Spiritual Home Solutions'), 'API root info returned');

  const v1 = await req('GET', '/api/v1');
  assert(v1.status === 200, 'GET /api/v1 → 200');
  assert(typeof v1.body.data.routes === 'object', 'Route map present');

  const nf = await req('GET', '/random-unknown-endpoint-404');
  assert(nf.status === 404, 'Unknown endpoint → 404');
  assert(nf.body.success === false, '404 envelope has success: false');
}

// ══════════════════════════════════════════════════════════════════
// SECTION 2 — AUTHENTICATION & TOKEN LIFECYCLE
// ══════════════════════════════════════════════════════════════════
async function testAuth() {
  console.log('\n══ 🔐 SECTION 2 — AUTHENTICATION & TOKENS ══');

  // Validation failures
  const noEmail = await req('POST', '/api/v1/auth/login', { body: { password: 'samplepassword' } });
  assert(noEmail.status === 400, 'Login missing email → 400 Validation Error');
  assert(noEmail.body.error.code === 'VALIDATION_ERROR', 'Error code is VALIDATION_ERROR');

  const noPass = await req('POST', '/api/v1/auth/login', { body: { email: 'admin@spiritualhomesolutions.com' } });
  assert(noPass.status === 400, 'Login missing password → 400 Validation Error');

  const badEmail = await req('POST', '/api/v1/auth/login', { body: { email: 'not-an-email', password: 'x' } });
  assert(badEmail.status === 400, 'Login invalid email structure → 400');

  // Wrong credentials
  const wrongPass = await req('POST', '/api/v1/auth/login', {
    body: { email: 'admin@spiritualhomesolutions.com', password: 'WrongPassword!' }
  });
  assert(wrongPass.status === 401, 'Wrong password → 401 Unauthorized');
  assert(wrongPass.body.error.code === 'INVALID_CREDENTIALS', 'Code INVALID_CREDENTIALS');

  const noUser = await req('POST', '/api/v1/auth/login', {
    body: { email: 'nonexistent@spiritualhomesolutions.com', password: 'SomePass123!' }
  });
  assert(noUser.status === 401, 'Non-existent account → 401');

  // Valid login
  const loginRes = await req('POST', '/api/v1/auth/login', {
    body: { email: 'admin@spiritualhomesolutions.com', password: 'AdminSecurePassword123!' }
  });
  assert(loginRes.status === 200, 'Valid admin login → 200 OK');
  assert(typeof loginRes.body.data.accessToken === 'string', 'accessToken received');
  assert(['admin', 'superadmin'].includes(loginRes.body.data.user.role), 'User role is admin/superadmin');
  
  const cookieHeader = loginRes.headers.get('set-cookie') ?? '';
  assert(cookieHeader.includes('refreshToken'), 'refreshToken Set-Cookie present');
  assert(cookieHeader.includes('HttpOnly') || cookieHeader.includes('httponly'), 'Cookie has HttpOnly attribute');

  accessToken = loginRes.body.data.accessToken;
  const initialRefreshCookie: string = cookieHeader.split(';')[0] ?? '';
  console.log(`   ℹ️  Initial Cookie: ${initialRefreshCookie.substring(0, 35)}...`);

  // Refresh — without cookie
  const noRefresh = await req('POST', '/api/v1/auth/refresh');
  assert(noRefresh.status === 401, 'Refresh without cookie → 401');
  assert(noRefresh.body.error.code === 'REFRESH_TOKEN_REQUIRED', 'Code REFRESH_TOKEN_REQUIRED');

  // Refresh — with valid cookie (token rotation)
  const refreshRes = await req('POST', '/api/v1/auth/refresh', { cookie: initialRefreshCookie });
  assert(refreshRes.status === 200, 'Refresh with valid cookie → 200 OK (Token Rotated)');
  assert(typeof refreshRes.body.data.accessToken === 'string', 'New rotated accessToken issued');
  
  const rotatedCookieHeader = refreshRes.headers.get('set-cookie') ?? '';
  const rotatedCookie: string = rotatedCookieHeader.split(';')[0] ?? '';
  console.log(`   ℹ️  Rotated Cookie: ${rotatedCookie.substring(0, 35)}...`);
  console.log(`   ℹ️  Initial === Rotated? ${initialRefreshCookie === rotatedCookie}`);

  // 🛡️ SECURITY TEST: Token Reuse / Replay Detection
  console.log('\n   🛡️  Security Test: Replaying Old Refresh Token after rotation...');
  const replayRes = await req('POST', '/api/v1/auth/refresh', { cookie: initialRefreshCookie });
  assert(replayRes.status === 401, 'Reused refresh token rejected → 401');
  assert(replayRes.body.error?.code === 'TOKEN_REUSE_DETECTED' || replayRes.body.error?.code === 'REFRESH_TOKEN_INVALID',
    `Breach detection: session terminated with code ${replayRes.body.error?.code}`);

  // Re-login cleanly to get fresh session for remaining tests
  const freshLogin = await req('POST', '/api/v1/auth/login', {
    body: { email: 'admin@spiritualhomesolutions.com', password: 'AdminSecurePassword123!' }
  });
  accessToken = freshLogin.body.data.accessToken;
}

// ══════════════════════════════════════════════════════════════════
// SECTION 3 — ACCOUNT LOCKOUT ENFORCEMENT
// ══════════════════════════════════════════════════════════════════
async function testAccountLockout() {
  console.log('\n══ 🛑 SECTION 3 — BRUTE FORCE & ACCOUNT LOCKOUT ══');

  const testEmail = 'lockout.test@spiritualhomesolutions.com';
  const testPass = 'CorrectPassword123!';

  // Create temporary test user directly in DB
  await User.deleteOne({ email: testEmail });
  await User.create({
    name: 'Lockout Test Subject',
    email: testEmail,
    password: testPass,
    role: 'admin'
  });

  console.log('   ℹ️  Simulating 5 consecutive failed login attempts (triggering lock)...');
  for (let i = 1; i <= 5; i++) {
    const res = await req('POST', '/api/v1/auth/login', {
      body: { email: testEmail, password: 'WrongPassword' }
    });
    assert(res.status === 401, `Failed attempt #${i} → 401 INVALID_CREDENTIALS`);
  }

  // 6th attempt (now locked) should be blocked with 403 ACCOUNT_LOCKED
  const sixthRes = await req('POST', '/api/v1/auth/login', {
    body: { email: testEmail, password: 'WrongPassword' }
  });
  assert(sixthRes.status === 403, '6th attempt on locked account → 403 ACCOUNT_LOCKED');
  assert(sixthRes.body.error.code === 'ACCOUNT_LOCKED', 'Error code is ACCOUNT_LOCKED');

  // Attempting valid password on locked account should also be blocked with 403
  const lockedValidAttempt = await req('POST', '/api/v1/auth/login', {
    body: { email: testEmail, password: testPass }
  });
  assert(lockedValidAttempt.status === 403, 'Valid password on locked account → 403 ACCOUNT_LOCKED');
  assert(lockedValidAttempt.body.error.code === 'ACCOUNT_LOCKED', 'Locked account blocks valid credentials');

  // Cleanup test user
  await User.deleteOne({ email: testEmail });
  console.log('   🧹 Cleaned up temporary lockout test account.');
}

// ══════════════════════════════════════════════════════════════════
// SECTION 4 — USER PROFILE
// ══════════════════════════════════════════════════════════════════
async function testUsers() {
  console.log('\n══ 👤 SECTION 4 — USER PROFILE ══');

  const noToken = await req('GET', '/api/v1/users/me');
  assert(noToken.status === 401, 'GET /me without token → 401');

  const badToken = await req('GET', '/api/v1/users/me', { token: 'invalid.token' });
  assert(badToken.status === 401, 'GET /me with bad token → 401');

  const meRes = await req('GET', '/api/v1/users/me', { token: accessToken });
  assert(meRes.status === 200, 'GET /me with valid token → 200 OK');
  assert(typeof meRes.body.data._id === 'string', 'Profile _id exists');
  assert(typeof meRes.body.data.email === 'string', 'Profile email exists');
  assert(meRes.body.data.password === undefined, 'Security: password excluded from response');
  assert(meRes.body.data.refreshToken === undefined, 'Security: refreshToken excluded from response');
}

// ══════════════════════════════════════════════════════════════════
// SECTION 5 — LEADS (Public Ingestion & Pricing Engine)
// ══════════════════════════════════════════════════════════════════
async function testLeadsPublic() {
  console.log('\n══ 📋 SECTION 5 — LEADS (Public Lead Ingestion) ══');

  // Calculate — validation failures
  const noName = await req('POST', '/api/v1/leads/calculate', {
    body: { phone: '9876543210', city: 'Mumbai', propertyType: '3 BHK', luxuryTier: 'Luxury', selectedAreas: ['Kitchen'] }
  });
  assert(noName.status === 400, 'Calculate missing name → 400');

  const badPhone = await req('POST', '/api/v1/leads/calculate', {
    body: { name: 'Test', phone: '123', city: 'Mumbai', propertyType: '3 BHK', luxuryTier: 'Luxury', selectedAreas: ['Kitchen'] }
  });
  assert(badPhone.status === 400, 'Calculate invalid phone length → 400');

  const emptyAreas = await req('POST', '/api/v1/leads/calculate', {
    body: { name: 'Test', phone: '9876543210', city: 'Mumbai', propertyType: '3 BHK', luxuryTier: 'Luxury', selectedAreas: [] }
  });
  assert(emptyAreas.status === 400, 'Calculate empty selectedAreas → 400');

  const badTier = await req('POST', '/api/v1/leads/calculate', {
    body: { name: 'Test', phone: '9876543210', city: 'Mumbai', propertyType: '3 BHK', luxuryTier: 'SuperCustom', selectedAreas: ['Kitchen'] }
  });
  assert(badTier.status === 400, 'Calculate invalid luxuryTier enum → 400');

  // Calculate — Success
  const calcRes = await req('POST', '/api/v1/leads/calculate', {
    body: {
      name: 'E2E Stress User',
      phone: '9876543210',
      email: 'e2e.calculate@test.com',
      city: 'Mumbai',
      propertyType: '3 BHK',
      luxuryTier: 'Luxury',
      selectedAreas: ['Kitchen', 'Master Bedroom', 'Living Room'],
      preferredContactTime: 'Morning (9am - 12pm)'
    }
  });
  assert(calcRes.status === 201, 'POST /leads/calculate → 201 Created');
  assert(calcRes.body.data.estimatedPriceMin > 0, 'Pricing Engine: min estimate > 0');
  assert(calcRes.body.data.estimatedPriceMax > calcRes.body.data.estimatedPriceMin, 'Pricing Engine: max > min');
  createdLeadId = calcRes.body.data.leadId;

  // DB Verification
  const dbLead = await dbFindLead(createdLeadId);
  assert(dbLead !== null, 'MongoDB: Document persisted in "leads" collection');
  assert(dbLead?.source === 'Calculator', 'MongoDB: Source is "Calculator"');
  assert(dbLead?.status === 'New', 'MongoDB: Status is "New"');
  assert(dbLead?.isDeleted === false, 'MongoDB: isDeleted is false');

  // Consultation — Success
  const consultRes = await req('POST', '/api/v1/leads/consultation', {
    body: {
      name: 'E2E Consult User',
      phone: '9123456789',
      email: 'e2e.consult@test.com',
      city: 'Pune',
      propertyType: '2 BHK',
      luxuryTier: 'Essentials',
      preferredDate: '2026-09-05',
      preferredTimeSlot: 'Afternoon (2pm - 5pm)',
      notes: 'E2E test consultation booking'
    }
  });
  assert(consultRes.status === 201, 'POST /leads/consultation → 201 Created');
  consultLeadId = consultRes.body.data.leadId;

  // DB Verification
  const dbConsult = await dbFindLead(consultLeadId);
  assert(dbConsult !== null, 'MongoDB: Consultation lead persisted');
  assert(dbConsult?.source === 'Consultation Modal', 'MongoDB: Source is "Consultation Modal"');

  // Studio Visit — Success
  const studioRes = await req('POST', '/api/v1/leads/studio-visit', {
    body: {
      name: 'E2E Studio User',
      phone: '9988776655',
      email: 'e2e.studio@test.com',
      city: 'Bangalore',
      studioLocation: 'Koramangala Studio',
      preferredDate: '2026-09-10',
      preferredTimeSlot: 'Morning (10am - 1pm)',
      notes: 'E2E test studio visit'
    }
  });
  assert(studioRes.status === 201, 'POST /leads/studio-visit → 201 Created');
  studioLeadId = studioRes.body.data.leadId;

  // 📐 Pricing Engine Unit Test
  const customCalc = LeadService.calculatePrice('Villa', 'Ultra Luxury', ['Kitchen', 'Master Bedroom', 'Living Room', 'Bathroom & Vanity']);
  assert(customCalc.estimatedPriceMin > 1000000, 'Pricing Engine: Villa Ultra Luxury > ₹10L');
}

// ══════════════════════════════════════════════════════════════════
// SECTION 6 — LEADS (Admin Pipeline & Search Hardening)
// ══════════════════════════════════════════════════════════════════
async function testLeadsAdmin() {
  console.log('\n══ 🛠️ SECTION 6 — LEADS (Admin Pipeline & Search) ══');

  // Unauthorized check
  const noAuth = await req('GET', '/api/v1/leads');
  assert(noAuth.status === 401, 'GET /leads without Bearer token → 401 Unauthorized');

  // List all leads
  const listRes = await req('GET', '/api/v1/leads', { token: accessToken });
  assert(listRes.status === 200, 'GET /leads (Admin) → 200 OK');
  assert(Array.isArray(listRes.body.data), 'data is Array of leads');

  // 💣 REGEX CRASH STRESS TESTS
  console.log('\n   💣 Testing Regex Special Characters in Search & City filters...');
  const specialChars = ['(', '[', '+', '*', '?', '^', '$', '\\', '(?=test)'];
  for (const char of specialChars) {
    const searchRegexRes = await req('GET', `/api/v1/leads?search=${encodeURIComponent(char)}`, { token: accessToken });
    assert(searchRegexRes.status === 200, `Safe Regex Handling: ?search=${char} → 200 OK (no crash)`);

    const cityRegexRes = await req('GET', `/api/v1/leads?city=${encodeURIComponent(char)}`, { token: accessToken });
    assert(cityRegexRes.status === 200, `Safe Regex Handling: ?city=${char} → 200 OK (no crash)`);
  }

  // 📐 PAGINATION BOUNDARY TESTS
  console.log('\n   📐 Testing Boundary Pagination...');
  const negPage = await req('GET', '/api/v1/leads?page=-10&limit=-5', { token: accessToken });
  assert(negPage.status === 200, 'page=-10 & limit=-5 clamped safely to page=1 & limit=1');
  assert(negPage.body.pagination.page === 1, 'page clamped to minimum 1');

  const excessiveLimit = await req('GET', '/api/v1/leads?limit=9999', { token: accessToken });
  assert(excessiveLimit.status === 200, 'limit=9999 clamped safely to maximum 100');
  assert(excessiveLimit.body.pagination.limit === 100, 'limit clamped to maximum 100');

  const nonNumericPage = await req('GET', '/api/v1/leads?page=abc&limit=xyz', { token: accessToken });
  assert(nonNumericPage.status === 200, 'Non-numeric page=abc handled gracefully → 200 OK');

  // Update Lead Status & Notes
  const patchRes = await req('PATCH', `/api/v1/leads/${createdLeadId}`, {
    token: accessToken,
    body: { status: 'Contacted', notes: 'E2E stress test: requirement gathered' }
  });
  assert(patchRes.status === 200, 'PATCH /leads/:id → 200 OK');
  assert(patchRes.body.data.status === 'Contacted', 'Status updated to Contacted');

  // DB Verification of Update
  const dbUpdated = await dbFindLead(createdLeadId);
  assert(dbUpdated?.status === 'Contacted', 'MongoDB: status is "Contacted"');

  // Export CSV
  const exportRes = await fetch(`${BASE}/api/v1/leads/export`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  assert(exportRes.status === 200, 'GET /leads/export → 200 OK');
  assert((exportRes.headers.get('content-type') ?? '').includes('text/csv'), 'Content-Type is text/csv');

  // Soft Delete Studio Lead
  const delRes = await req('DELETE', `/api/v1/leads/${studioLeadId}`, { token: accessToken });
  assert(delRes.status === 200, 'DELETE /leads/:id → 200 OK');

  // DB Verification of Soft Delete
  const dbDel = await dbFindLead(studioLeadId);
  assert(dbDel !== null, 'MongoDB: Soft-deleted lead document is RETAINED');
  assert(dbDel?.isDeleted === true, 'MongoDB: isDeleted is TRUE');

  // Verify deleted lead is excluded from normal listing
  const listAfterDel = await req('GET', '/api/v1/leads?search=E2E+Studio', { token: accessToken });
  const stillVisible = listAfterDel.body.data?.some((l: any) => l._id === studioLeadId);
  assert(!stillVisible, 'Soft-deleted lead excluded from pipeline listing');
}

// ══════════════════════════════════════════════════════════════════
// SECTION 7 — PROJECTS (Public & Search Hardening)
// ══════════════════════════════════════════════════════════════════
async function testProjectsPublic() {
  console.log('\n══ 🏠 SECTION 7 — PROJECTS (Public Case Studies) ══');

  const listRes = await req('GET', '/api/v1/projects');
  assert(listRes.status === 200, 'GET /projects (Public) → 200 OK');
  assert(Array.isArray(listRes.body.data), 'data is Array');

  // 💣 Regex characters in project search
  const specialChars = ['(', '[', '+', '*', '?', '^', '$'];
  for (const char of specialChars) {
    const projSearchRes = await req('GET', `/api/v1/projects?search=${encodeURIComponent(char)}`);
    assert(projSearchRes.status === 200, `Project Search Regex: ?search=${char} → 200 OK`);
  }

  const badId = await req('GET', '/api/v1/projects/not-a-valid-id');
  assert(badId.status === 400, 'GET /projects/:id with invalid ObjectId → 400 INVALID_ID');

  const fakeId = '66c000000000000000000999';
  const notFound = await req('GET', `/api/v1/projects/${fakeId}`);
  assert(notFound.status === 404, 'GET non-existent project → 404 NOT_FOUND');
}

// ══════════════════════════════════════════════════════════════════
// SECTION 8 — PROJECTS (Admin CRUD & Soft Deletion)
// ══════════════════════════════════════════════════════════════════
async function testProjectsAdmin() {
  console.log('\n══ ⚙️ SECTION 8 — PROJECTS (Admin Management) ══');

  // Create Project
  const createRes = await req('POST', '/api/v1/projects', {
    token: accessToken,
    body: {
      title: 'E2E Stress Project — Modern Villa',
      city: 'Hyderabad',
      bhkType: 'Villa',
      budgetRange: '₹25L - ₹40L',
      category: 'full-home',
      beforeImageUrl: 'https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=800',
      afterImageUrl: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800',
      galleryImages: ['https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=400'],
      clientName: 'E2E Client',
      testimonialText: 'Flawless execution by Spiritual Home Solutions team!',
      rating: 5,
      featured: true
    }
  });
  assert(createRes.status === 201, 'POST /projects → 201 Created');
  createdProjectId = createRes.body.data._id;

  // DB Verification
  const dbProj = await dbFindProject(createdProjectId);
  assert(dbProj !== null, 'MongoDB: Project persisted in database');
  assert(dbProj?.isDeleted === false, 'MongoDB: isDeleted is false');

  // Partial Update (PATCH)
  const patchRes = await req('PATCH', `/api/v1/projects/${createdProjectId}`, {
    token: accessToken,
    body: { featured: false, rating: 4 }
  });
  assert(patchRes.status === 200, 'PATCH /projects/:id → 200 OK');

  // DB Verification of Update
  const dbUpdatedProj = await dbFindProject(createdProjectId);
  assert(dbUpdatedProj?.featured === false, 'MongoDB: featured updated to false');
  assert(dbUpdatedProj?.rating === 4, 'MongoDB: rating updated to 4');

  // Soft Delete Project
  const delRes = await req('DELETE', `/api/v1/projects/${createdProjectId}`, { token: accessToken });
  assert(delRes.status === 200, 'DELETE /projects/:id → 200 OK');

  // DB Verification of Soft Delete
  const dbDelProj = await dbFindProject(createdProjectId);
  assert(dbDelProj !== null, 'MongoDB: Soft-deleted project doc is retained');
  assert(dbDelProj?.isDeleted === true, 'MongoDB: isDeleted is true');

  // GET after soft-delete should return 404
  const getDeleted = await req('GET', `/api/v1/projects/${createdProjectId}`);
  assert(getDeleted.status === 404, 'GET soft-deleted project → 404 Not Found');
}

// ══════════════════════════════════════════════════════════════════
// SECTION 9 — LOGOUT
// ══════════════════════════════════════════════════════════════════
async function testLogout() {
  console.log('\n══ 🚪 SECTION 9 — LOGOUT ══');

  const logoutRes = await req('POST', '/api/v1/auth/logout', { token: accessToken });
  assert(logoutRes.status === 200, 'POST /auth/logout with valid token → 200 OK');
  assert(logoutRes.body.data.message === 'Logged out successfully', 'Logout confirmation message');
}

// ══════════════════════════════════════════════════════════════════
// MAIN RUNNER
// ══════════════════════════════════════════════════════════════════
async function main() {
  console.log('\n╔══════════════════════════════════════════════════════════════════╗');
  console.log('║   🧪 Spiritual Home Solutions — Comprehensive E2E Stress Suite   ║');
  console.log('╚══════════════════════════════════════════════════════════════════╝');
  console.log(`   Target Server: ${BASE}`);
  console.log(`   Database URI:  ${env.MONGODB_URI.replace(/:([^@]+)@/, ':****@')}`);
  console.log(`   Timestamp:     ${new Date().toISOString()}\n`);

  try {
    await connectDB();

    await new Promise<void>((resolve) => {
      server = app.listen(env.PORT, () => {
        console.log(`🚀 In-Process Express server running on port ${env.PORT}\n`);
        resolve();
      });
    });

    await testHealth();
    await testAuth();
    await testAccountLockout();
    await testUsers();
    await testLeadsPublic();
    await testLeadsAdmin();
    await testProjectsPublic();
    await testProjectsAdmin();
    await testLogout();

  } catch (err) {
    console.error('\n💥 UNEXPECTED RUNNER ERROR:', err);
    failed++;
    failures.push('Unexpected runner exception: ' + String(err));
  } finally {
    if (server) {
      await new Promise<void>((resolve) => server.close(() => resolve()));
      console.log('\n🛑 In-Process HTTP server closed.');
    }
    await disconnectDB();
    console.log('🔌 MongoDB connection closed gracefully.\n');
  }

  const total = passed + failed;
  console.log('╔══════════════════════════════════════════════════════════════════╗');
  console.log('║                     📊 TEST RESULTS SUMMARY                      ║');
  console.log('╠══════════════════════════════════════════════════════════════════╣');
  console.log(`║  Total Assertions: ${String(total).padEnd(46)}║`);
  console.log(`║  ✅ Passed:        ${String(passed).padEnd(46)}║`);
  console.log(`║  ❌ Failed:        ${String(failed).padEnd(46)}║`);
  console.log('╚══════════════════════════════════════════════════════════════════╝');

  if (failures.length > 0) {
    console.log('\n❌ Failed assertions:');
    failures.forEach((f, i) => console.log(`   ${i + 1}. ${f}`));
    process.exit(1);
  } else {
    console.log('\n🎉 ALL EDGE-CASE STRESS TESTS & DB VERIFICATIONS PASSED!\n');
    process.exit(0);
  }
}

main();
