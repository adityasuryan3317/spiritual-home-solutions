import { Router } from 'express';
import { ProjectController } from './project.controller.js';
import { validate } from '../../middleware/validate.js';
import {
  createProjectSchema,
  updateProjectSchema,
  getProjectsQuerySchema,
  projectIdParamSchema
} from './project.schema.js';
import { requireAuth } from '../../middleware/requireAuth.js';
import { roleGuard } from '../../middleware/roleGuard.js';

const router = Router();

// Public Case Studies Showcase Routes
router.get('/', validate(getProjectsQuerySchema), ProjectController.getProjects);
router.get('/:id', validate(projectIdParamSchema), ProjectController.getProjectById);

// Admin Case Studies Management Routes
router.post('/', requireAuth, roleGuard(['admin', 'superadmin']), validate(createProjectSchema), ProjectController.createProject);
router.patch('/:id', requireAuth, roleGuard(['admin', 'superadmin']), validate(updateProjectSchema), ProjectController.updateProject);
router.delete('/:id', requireAuth, roleGuard(['admin', 'superadmin']), validate(projectIdParamSchema), ProjectController.deleteProject);

export const projectRouter = router;
