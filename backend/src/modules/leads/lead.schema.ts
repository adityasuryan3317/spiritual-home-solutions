import { z } from 'zod';

const phoneRegex = /^[0-9+ -]{10,15}$/;

export const calculateEstimateSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').trim(),
    phone: z.string().regex(phoneRegex, 'Valid 10-digit phone number is required').trim(),
    email: z.string().email('Invalid email address').optional().or(z.literal('')),
    city: z.string().min(2, 'City is required').trim(),
    propertyType: z.enum([
      '1 BHK',
      '2 BHK',
      '3 BHK',
      '4+ BHK',
      'Villa',
      'Commercial / Office',
      'Custom'
    ]),
    luxuryTier: z.enum(['Essentials', 'Luxury', 'Ultra Luxury']),
    selectedAreas: z.array(z.string()).min(1, 'Please select at least one area'),
    preferredContactTime: z.string().optional()
  })
});

export const consultationSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').trim(),
    phone: z.string().regex(phoneRegex, 'Valid 10-digit phone number is required').trim(),
    email: z.string().email('Invalid email address').optional().or(z.literal('')),
    city: z.string().min(2, 'City is required').trim(),
    propertyType: z.string().min(1, 'Property type is required').default('2 BHK'),
    luxuryTier: z.enum(['Essentials', 'Luxury', 'Ultra Luxury']).optional().default('Luxury'),
    preferredDate: z.string().optional(),
    preferredTimeSlot: z.string().optional(),
    notes: z.string().max(1000).optional()
  })
});

export const studioVisitSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').trim(),
    phone: z.string().regex(phoneRegex, 'Valid 10-digit phone number is required').trim(),
    email: z.string().email('Invalid email address').optional().or(z.literal('')),
    city: z.string().min(2, 'City is required').trim(),
    studioLocation: z.string().min(2, 'Studio location is required').trim(),
    preferredDate: z.string().min(1, 'Preferred date is required'),
    preferredTimeSlot: z.string().min(1, 'Preferred time slot is required'),
    notes: z.string().max(1000).optional()
  })
});

export const getLeadsQuerySchema = z.object({
  query: z.object({
    page: z.string().optional().transform((v) => (v ? Math.max(1, parseInt(v, 10)) : 1)),
    limit: z.string().optional().transform((v) => (v ? Math.min(100, Math.max(1, parseInt(v, 10))) : 20)),
    status: z.enum(['New', 'Contacted', 'In Consultation', 'Converted', 'Closed']).optional(),
    city: z.string().optional(),
    source: z.enum(['Calculator', 'Consultation Modal', 'Studio Visit', 'Category Page']).optional(),
    luxuryTier: z.enum(['Essentials', 'Luxury', 'Ultra Luxury']).optional(),
    search: z.string().optional()
  })
});

export const updateLeadSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ID format')
  }),
  body: z.object({
    status: z.enum(['New', 'Contacted', 'In Consultation', 'Converted', 'Closed']).optional(),
    notes: z.string().max(2000).optional()
  })
});

export const leadIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ID format')
  })
});
