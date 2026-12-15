import { createCustomerSchema } from "@/server/customers/schema";
import { createCustomer, listCustomers } from "@/server/customers/service";
import { handleError } from "@/server/errors";
import { paginationSchema } from "@/server/schema";

export async function POST(request: Request) {
  try {
    const input = createCustomerSchema.parse(await request.json());
    return Response.json(await createCustomer(input), { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}

export async function GET(request: Request) {
  try {
    const query = paginationSchema.parse(Object.fromEntries(new URL(request.url).searchParams));
    return Response.json(await listCustomers(query));
  } catch (error) {
    return handleError(error);
  }
}
