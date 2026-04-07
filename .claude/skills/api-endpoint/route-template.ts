import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { validateRequest } from '../middleware/validate';
import { SomeService } from '../services/some.service';

const router = Router();

const createRequestSchema = z.object({
  body: z.object({
    // define fields
  }),
});

router.post(
  '/',
  validateRequest(createRequestSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await SomeService.create(req.body);
      res.status(201).json({ data: result });
    } catch (err) {
      next(err);
    }
  },
);

export { router };
