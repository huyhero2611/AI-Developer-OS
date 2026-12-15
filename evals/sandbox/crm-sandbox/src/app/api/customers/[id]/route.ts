import { getCustomer } from "@/server/customers/service";
import { handleError } from "@/server/errors";
import { idParamSchema } from "@/server/schema";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const id = idParamSchema.parse((await params).id);
    return Response.json(await getCustomer(id));
  } catch (error) {
    return handleError(error);
  }
}
