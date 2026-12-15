import { db } from "@/server/db";

export const orderRepository = {
  create(data: { customerId: number; quantity: number; unitPrice: number; total: number }) {
    return db.order.create({ data });
  },

  findById(id: number) {
    return db.order.findUnique({ where: { id } });
  },

  findByCustomerId(customerId: number) {
    return db.order.findMany({ where: { customerId } });
  },
};
