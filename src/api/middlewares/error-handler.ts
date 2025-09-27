import { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app-error";

export const errorHandler: ErrorRequestHandler = (
  err: unknown,
  _req,
  res,
  _next,
) => {
  let status;
  let body;

  if (err instanceof ZodError) {
    status = 400;
    body = {
      code: "VALIDATION_ERROR",
      payload: {
        issues: err.issues,
      },
    };
  } else if (err instanceof AppError) {
    status = err.status;
    body = { code: err.code };
  } else {
    status = 500;
    body = { code: "UNKNOWN_ERROR" };
  }

  console.error(err);
  res.status(status).send(body);
};
