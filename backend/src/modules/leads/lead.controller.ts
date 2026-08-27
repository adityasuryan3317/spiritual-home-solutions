import { Request, Response, NextFunction } from 'express';
import { LeadService } from './lead.service.js';

export class LeadController {
  static async calculateEstimate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await LeadService.calculateAndCreateLead(req.body);
      res.status(201).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  static async bookConsultation(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const lead = await LeadService.bookConsultation(req.body);
      res.status(201).json({
        success: true,
        data: {
          leadId: lead._id.toString(),
          message: 'Free consultation booked successfully. Our interior designer will contact you shortly.',
          name: lead.name,
          city: lead.city,
          estimatedPriceMin: lead.estimatedPriceMin,
          estimatedPriceMax: lead.estimatedPriceMax
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async bookStudioVisit(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const lead = await LeadService.bookStudioVisit(req.body);
      res.status(201).json({
        success: true,
        data: {
          leadId: lead._id.toString(),
          message: 'Studio visit booked successfully. We look forward to meeting you at our experience center.',
          name: lead.name,
          studioLocation: lead.studioLocation,
          preferredDate: lead.preferredDate,
          preferredTimeSlot: lead.preferredTimeSlot
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async getLeads(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { page = 1, limit = 20, status, city, source, luxuryTier, search } = req.query;
      const result = await LeadService.getLeads({
        page: Number(page),
        limit: Number(limit),
        status: status as any,
        city: city as string | undefined,
        source: source as any,
        luxuryTier: luxuryTier as any,
        search: search as string | undefined
      });

      res.status(200).json({
        success: true,
        data: result.leads,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateLead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(req.params.id);
      const lead = await LeadService.updateLead(id, req.body);
      res.status(200).json({
        success: true,
        data: lead
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteLead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(req.params.id);
      await LeadService.deleteLead(id);
      res.status(200).json({
        success: true,
        data: {
          message: 'Lead soft-deleted successfully'
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async exportCSV(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const csv = await LeadService.generateCSV();
      const filename = `leads_export_${new Date().toISOString().split('T')[0]}.csv`;

      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.status(200).send(csv);
    } catch (error) {
      next(error);
    }
  }
}
