import { z } from 'zod';

const categoryEnum = z.enum([
  'modular-kitchen',
  'wardrobes',
  'space-savers',
  'office-school',
  'vanity-bathrooms',
  'doors-windows-living',
  'full-home'
]);

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title is required').trim(),
    city: z.string().min(2, 'City is required').trim(),
    bhkType: z.string().min(1, 'BHK type is required').trim(),
    budgetRange: z.string().min(1, 'Budget range is required').trim(),
    category: categoryEnum.default('full-home'),
    beforeImageUrl: z.string().min(1, 'Before image URL is required'),
    afterImageUrl: z.string().min(1, 'After image URL is required'),
    galleryImages: z.array(z.string()).default([]),
    clientName: z.string().min(2, 'Client name is required').trim(),
    testimonialText: z.string().min(5, 'Testimonial text is required').trim(),
    rating: z.number().min(1).max(5).default(5),
    featured: z.boolean().default(false)
  })
});

export const updateProjectSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ID format')
  }),
  body: z.object({
    title: z.string().min(3).trim().optional(),
    city: z.string().min(2).trim().optional(),
    bhkType: z.string().trim().optional(),
    budgetRange: z.string().trim().optional(),
    category: categoryEnum.optional(),
    beforeImageUrl: z.string().optional(),
    afterImageUrl: z.string().optional(),
    galleryImages: z.array(z.string()).optional(),
    clientName: z.string().min(2).trim().optional(),
    testimonialText: z.string().min(5).trim().optional(),
    rating: z.number().min(1).max(5).optional(),
    featured: z.boolean().optional()
  })
});

export const getProjectsQuerySchema = z.object({
  query: z.object({
    page: z.string().optional().transform((v) => (v ? Math.max(1, parseInt(v, 10)) : 1)),
    limit: z.string().optional().transform((v) => (v ? Math.min(100, Math.max(1, parseInt(v, 10))) : 20)),
    city: z.string().optional(),
    bhkType: z.string().optional(),
    budgetRange: z.string().optional(),
    category: categoryEnum.optional(),
    featured: z.string().optional().transform((v) => (v === 'true' ? true : v === 'false' ? false : undefined)),
    search: z.string().optional()
  })
});

export const projectIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ID format')
  })
});
