import { Router } from 'express';
import { LeadController } from './lead.controller.js';
import { validate } from '../../middleware/validate.js';
import {
  calculateEstimateSchema,
  consultationSchema,
  studioVisitSchema,
  getLeadsQuerySchema,
  updateLeadSchema,
  leadIdParamSchema
} from './lead.schema.js';
import { requireAuth } from '../../middleware/requireAuth.js';
import { roleGuard } from '../../middleware/roleGuard.js';

const router = Router();

// Public Conversion & Lead Capture Endpoints
router.post('/calculate', validate(calculateEstimateSchema), LeadController.calculateEstimate);
router.post('/consultation', validate(consultationSchema), LeadController.bookConsultation);
router.post('/studio-visit', validate(studioVisitSchema), LeadController.bookStudioVisit);

// Admin Lead Pipeline Management Endpoints
router.get('/export', requireAuth, roleGuard(['admin', 'superadmin']), LeadController.exportCSV);
router.get('/', requireAuth, roleGuard(['admin', 'superadmin']), validate(getLeadsQuerySchema), LeadController.getLeads);
router.patch('/:id', requireAuth, roleGuard(['admin', 'superadmin']), validate(updateLeadSchema), LeadController.updateLead);
router.delete('/:id', requireAuth, roleGuard(['admin', 'superadmin']), validate(leadIdParamSchema), LeadController.deleteLead);

export const leadRouter = router;
