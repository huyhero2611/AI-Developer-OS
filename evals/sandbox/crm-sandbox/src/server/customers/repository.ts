import { db } from "@/server/db";

export const customerRepository = {
  create(data: { name: string; email: string; phone: string | null }) {
    return db.customer.create({ data });
  },

  findById(id: number) {
    return db.customer.findUnique({ where: { id } });
  },

  findByEmail(email: string) {
    return db.customer.findUnique({ where: { email } });
  },

  async list(skip: number, take: number) {
    const [items, total] = await Promise.all([
      db.customer.findMany({ orderBy: { id: "asc" }, skip, take }),
      db.customer.count(),
    ]);
    return { items, total };
  },
};
