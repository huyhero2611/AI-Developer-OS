import type { Customer } from "@/generated/prisma/client";
import { trimToNull } from "@/lib/text";
import type { CreateCustomerInput } from "./schema";

export function toCreateData(input: CreateCustomerInput) {
  return {
    name: input.name,
    email: input.email,
    phone: trimToNull(input.phone),
  };
}

export function toResponse(customer: Customer) {
  return {
    id: customer.id,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
  };
}
