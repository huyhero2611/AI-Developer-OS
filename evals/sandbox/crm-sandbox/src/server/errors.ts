import { ZodError } from "zod";

export class NotFoundError extends Error {}
export class ConflictError extends Error {}

function problem(status: number, title: string, extra?: Record<string, unknown>) {
  return Response.json({ status, title, ...extra }, { status });
}

/** Chuyển lỗi thành phản hồi JSON thống nhất. Dùng ở mọi route handler. */
export function handleError(error: unknown): Response {
  if (error instanceof ZodError) {
    return problem(400, "Dữ liệu không hợp lệ", {
      errors: error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message })),
    });
  }
  if (error instanceof SyntaxError) {
    return problem(400, "Nội dung yêu cầu không phải JSON hợp lệ");
  }
  if (error instanceof NotFoundError) {
    return problem(404, error.message);
  }
  if (error instanceof ConflictError) {
    return problem(409, error.message);
  }
  console.error(error);
  return problem(500, "Lỗi máy chủ");
}
