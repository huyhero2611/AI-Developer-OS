import { describe, expect, it } from "vitest";
import { createCustomer } from "@/server/customers/service";
import { NotFoundError } from "@/server/errors";
import { calculateTotal, createOrder } from "@/server/orders/service";

describe("calculateTotal", () => {
  it("không giảm giá cho đơn nhỏ", () => {
    expect(calculateTotal(1, 100_000)).toBe(100_000);
  });

  it("giảm giá cho đơn lớn", () => {
    expect(calculateTotal(20, 100_000)).toBe(1_800_000);
  });
});

describe("createOrder", () => {
  it("tạo đơn hàng cho khách hàng có thật", async () => {
    const customer = await createCustomer({ name: "Dung", email: "dung@example.com" });
    const order = await createOrder({ customerId: customer.id, quantity: 2, unitPrice: 50_000 });
    expect(order).toMatchObject({ customerId: customer.id, total: 100_000 });
  });

  it("báo lỗi khi khách hàng không tồn tại", async () => {
    await expect(createOrder({ customerId: 99999, quantity: 1, unitPrice: 1000 })).rejects.toBeInstanceOf(
      NotFoundError,
    );
  });
});
