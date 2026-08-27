import { Request, Response, NextFunction } from 'express';
import { ProjectService } from './project.service.js';

export class ProjectController {
  static async getProjects(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { page = 1, limit = 20, city, bhkType, budgetRange, category, featured, search } = req.query;
      const result = await ProjectService.getProjects({
        page: Number(page),
        limit: Number(limit),
        city: city as string | undefined,
        bhkType: bhkType as string | undefined,
        budgetRange: budgetRange as string | undefined,
        category: category as any,
        featured: featured !== undefined ? String(featured) === 'true' : undefined,
        search: search as string | undefined
      });

      res.status(200).json({
        success: true,
        data: result.projects,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  static async getProjectById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(req.params.id);
      const project = await ProjectService.getProjectById(id);
      res.status(200).json({
        success: true,
        data: project
      });
    } catch (error) {
      next(error);
    }
  }

  static async createProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const project = await ProjectService.createProject(req.body);
      res.status(201).json({
        success: true,
        data: project
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(req.params.id);
      const project = await ProjectService.updateProject(id, req.body);
      res.status(200).json({
        success: true,
        data: project
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteProject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(req.params.id);
      await ProjectService.deleteProject(id);
      res.status(200).json({
        success: true,
        data: {
          message: 'Project soft-deleted successfully'
        }
      });
    } catch (error) {
      next(error);
    }
  }
}
