import { AppError } from "../../../shared/errors/app-error";

export class UserNotFoundError extends AppError {
  constructor() {
    super("USER_NOT_FOUND", 404);
  }
}

export class UserWrongPasswordError extends AppError {
  constructor() {
    super("USER_WRONG_PASSWORD", 400);
  }
}

export class EmailTakenError extends AppError {
  constructor() {
    super("EMAIL_TAKEN", 409);
  }
}
