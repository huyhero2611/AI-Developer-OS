import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/customers/route";
import { GET as getCustomerRoute } from "@/app/api/customers/[id]/route";

function postJson(body: unknown) {
  return new Request("http://localhost/api/customers", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("API khách hàng", () => {
  it("tạo khách hàng và chuẩn hóa dữ liệu", async () => {
    const response = await POST(
      postJson({ name: " An Nguyen ", email: "An@Example.com", phone: " 0901234567 " }),
    );
    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({
      name: "An Nguyen",
      email: "an@example.com",
      phone: "0901234567",
    });
  });

  it("từ chối email không hợp lệ", async () => {
    const response = await POST(postJson({ name: "Binh", email: "not-an-email" }));
    expect(response.status).toBe(400);
  });

  it("trả 404 khi không có khách hàng", async () => {
    const response = await getCustomerRoute(new Request("http://localhost/api/customers/99999"), {
      params: Promise.resolve({ id: "99999" }),
    });
    expect(response.status).toBe(404);
  });

  it("trả 409 khi trùng email", async () => {
    const body = { name: "Chi", email: "chi@example.com" };
    expect((await POST(postJson(body))).status).toBe(201);
    expect((await POST(postJson(body))).status).toBe(409);
  });
});
