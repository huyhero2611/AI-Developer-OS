import { z } from "zod";

export const createOrderSchema = z.object({
  customerId: z.number().int().positive(),
  quantity: z.number().int().min(1),
  unitPrice: z.number().int().min(1),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
