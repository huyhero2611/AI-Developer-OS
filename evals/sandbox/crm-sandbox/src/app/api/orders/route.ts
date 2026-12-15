import { handleError } from "@/server/errors";
import { createOrderSchema } from "@/server/orders/schema";
import { createOrder } from "@/server/orders/service";

export async function POST(request: Request) {
  try {
    const input = createOrderSchema.parse(await request.json());
    return Response.json(await createOrder(input), { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}
