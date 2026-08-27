import { LeadService } from '../modules/leads/lead.service.js';
import { safeCompare } from '../utils/tokenCompare.js';
import { signAccessToken, verifyAccessToken } from '../utils/jwt.js';
import { calculateEstimateSchema } from '../modules/leads/lead.schema.js';

async function runTests() {
  console.log('🧪 Starting Spiritual Home Solutions Test Suite...\n');

  // Test 1: Price Estimator Calculation
  console.log('1. Testing Price Estimator Calculation Engine...');
  const est1 = LeadService.calculatePrice('3 BHK', 'Luxury', ['Kitchen', 'Master Bedroom', 'Living Room']);
  console.log(`   3 BHK Luxury result: ${est1.formattedEstimate} (Min: ₹${est1.estimatedPriceMin}, Max: ₹${est1.estimatedPriceMax})`);
  if (est1.estimatedPriceMin <= 0 || est1.estimatedPriceMax <= est1.estimatedPriceMin) {
    throw new Error('Price estimator failed calculation check');
  }
  console.log('   ✅ Price Calculation Engine Verified.\n');

  // Test 2: Timing-Safe Comparison
  console.log('2. Testing Timing-Safe Token Comparison...');
  const match = safeCompare('token_secret_123', 'token_secret_123');
  const mismatch = safeCompare('token_secret_123', 'token_secret_456');
  if (!match || mismatch) {
    throw new Error('Timing-safe comparison failed');
  }
  console.log('   ✅ Timing-Safe Comparison Verified.\n');

  // Test 3: JWT Access Token Lifecycle
  console.log('3. Testing JWT Signing & Verification...');
  const payload = { userId: '64a1b2c3d4e5f6a7b8c9d0e1', role: 'admin' };
  const token = signAccessToken(payload);
  const verified = verifyAccessToken(token);
  if (verified.userId !== payload.userId || verified.role !== payload.role) {
    throw new Error('JWT verification mismatch');
  }
  console.log('   ✅ JWT Sign/Verify Verified.\n');

  // Test 4: Zod Schema Validation
  console.log('4. Testing Zod Input Schemas...');
  const validCalcPayload = {
    body: {
      name: 'Aarav Mehta',
      phone: '9876543210',
      email: 'aarav@example.com',
      city: 'Mumbai',
      propertyType: '3 BHK',
      luxuryTier: 'Luxury',
      selectedAreas: ['Kitchen', 'Master Bedroom']
    }
  };
  const parsedCalc = calculateEstimateSchema.safeParse(validCalcPayload);
  if (!parsedCalc.success) {
    throw new Error('Valid calculation payload was rejected by schema');
  }

  const invalidPhonePayload = {
    body: {
      name: 'Aarav Mehta',
      phone: '123', // invalid phone length
      city: 'Mumbai',
      propertyType: '3 BHK',
      luxuryTier: 'Luxury',
      selectedAreas: ['Kitchen']
    }
  };
  const parsedInvalid = calculateEstimateSchema.safeParse(invalidPhonePayload);
  if (parsedInvalid.success) {
    throw new Error('Invalid phone payload was improperly accepted');
  }
  console.log('   ✅ Zod Schemas Validation Verified.\n');

  console.log('🎉 All core business logic and security unit tests passed successfully!');
}

runTests().catch((err) => {
  console.error('❌ Test Suite Failed:', err);
  process.exit(1);
});
