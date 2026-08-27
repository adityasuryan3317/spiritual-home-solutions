import { Project, IProject, ProjectCategory } from './project.model.js';
import { escapeRegex } from '../../utils/regex.js';

interface ProjectFilters {
  page: number;
  limit: number;
  city?: string;
  bhkType?: string;
  budgetRange?: string;
  category?: ProjectCategory;
  featured?: boolean;
  search?: string;
}

export class ProjectService {
  static async getProjects(filters: ProjectFilters) {
    const query: Record<string, unknown> = { isDeleted: false };

    if (filters.city) query.city = new RegExp(escapeRegex(filters.city), 'i');
    if (filters.bhkType) query.bhkType = filters.bhkType;
    if (filters.budgetRange) query.budgetRange = filters.budgetRange;
    if (filters.category) query.category = filters.category;
    if (filters.featured !== undefined) query.featured = filters.featured;

    if (filters.search) {
      const searchRegex = new RegExp(escapeRegex(filters.search), 'i');
      query.$or = [{ title: searchRegex }, { city: searchRegex }, { clientName: searchRegex }];
    }

    const page = Math.max(1, Number(filters.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(filters.limit) || 20));
    const skip = (page - 1) * limit;

    const [projects, total] = await Promise.all([
      Project.find(query).sort({ featured: -1, createdAt: -1 }).skip(skip).limit(limit),
      Project.countDocuments(query)
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return {
      projects,
      pagination: {
        total,
        page,
        limit,
        totalPages
      }
    };
  }

  static async getProjectById(id: string): Promise<IProject> {
    const project = await Project.findOne({ _id: id, isDeleted: false });
    if (!project) {
      const err = new Error('Project not found') as Error & { statusCode?: number; code?: string };
      err.statusCode = 404;
      err.code = 'NOT_FOUND';
      throw err;
    }
    return project;
  }

  static async createProject(data: Partial<IProject>): Promise<IProject> {
    return Project.create(data);
  }

  static async updateProject(id: string, updates: Partial<IProject>): Promise<IProject> {
    const project = await Project.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!project) {
      const err = new Error('Project not found') as Error & { statusCode?: number; code?: string };
      err.statusCode = 404;
      err.code = 'NOT_FOUND';
      throw err;
    }
    return project;
  }

  static async deleteProject(id: string): Promise<IProject> {
    const project = await Project.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { $set: { isDeleted: true } },
      { returnDocument: 'after' }
    );

    if (!project) {
      const err = new Error('Project not found') as Error & { statusCode?: number; code?: string };
      err.statusCode = 404;
      err.code = 'NOT_FOUND';
      throw err;
    }
    return project;
  }
}
