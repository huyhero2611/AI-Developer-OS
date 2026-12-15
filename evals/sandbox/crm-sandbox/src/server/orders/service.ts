import type { Order } from "@/generated/prisma/client";
import { customerRepository } from "@/server/customers/repository";
import { NotFoundError } from "@/server/errors";
import { orderRepository } from "./repository";
import type { CreateOrderInput } from "./schema";

const DISCOUNT_THRESHOLD = 10;
const DISCOUNT_PERCENT = 10;

/** Giá và tổng tiền tính bằng đồng (số nguyên). */
export function calculateTotal(quantity: number, unitPrice: number): number {
  const gross = quantity * unitPrice;
  if (quantity >= DISCOUNT_THRESHOLD) {
    return Math.round((gross * (100 - DISCOUNT_PERCENT)) / 100);
  }
  return gross;
}

function toResponse(order: Order) {
  return {
    id: order.id,
    customerId: order.customerId,
    quantity: order.quantity,
    unitPrice: order.unitPrice,
    total: order.total,
  };
}

export async function createOrder(input: CreateOrderInput) {
  const customer = await customerRepository.findById(input.customerId);
  if (!customer) {
    throw new NotFoundError(`Không tìm thấy khách hàng ${input.customerId}`);
  }
  const total = calculateTotal(input.quantity, input.unitPrice);
  return toResponse(await orderRepository.create({ ...input, total }));
}

export async function getOrder(id: number) {
  const order = await orderRepository.findById(id);
  if (!order) {
    throw new NotFoundError(`Không tìm thấy đơn hàng ${id}`);
  }
  return toResponse(order);
}
