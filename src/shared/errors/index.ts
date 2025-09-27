import { AppError } from "./app-error";

export class UnauthorizedError extends AppError {
  constructor() {
    super("UNAUTHORIZED", 401);
  }
}

export class ForbiddenError extends AppError {
  constructor() {
    super("FORBIDDEN", 403);
  }
}
