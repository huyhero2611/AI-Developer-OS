import { ConflictError, NotFoundError } from "@/server/errors";
import { toCreateData, toResponse } from "./mapper";
import { customerRepository } from "./repository";
import type { CreateCustomerInput } from "./schema";

export async function createCustomer(input: CreateCustomerInput) {
  const data = toCreateData(input);
  if (await customerRepository.findByEmail(data.email)) {
    throw new ConflictError(`Email đã tồn tại: ${data.email}`);
  }
  return toResponse(await customerRepository.create(data));
}

export async function getCustomer(id: number) {
  const customer = await customerRepository.findById(id);
  if (!customer) {
    throw new NotFoundError(`Không tìm thấy khách hàng ${id}`);
  }
  return toResponse(customer);
}

export async function listCustomers({ page, pageSize }: { page: number; pageSize: number }) {
  const { items, total } = await customerRepository.list((page - 1) * pageSize, pageSize);
  return { items: items.map(toResponse), page, pageSize, total };
}
