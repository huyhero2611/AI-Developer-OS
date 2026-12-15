import { z } from "zod";

export const createCustomerSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().pipe(z.email().max(160)),
  phone: z.string().max(30).optional(),
});

export type CreateCustomerInput = z.infer<typeof createCustomerSchema>;
