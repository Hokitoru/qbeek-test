import { ERole } from "../../app/users/types";
import { jwtService } from "../../app/users/services/jwt.service";
import { NextFunction, Response, Request } from "express";
import { ForbiddenError, UnauthorizedError } from "../../shared/errors";

export const authMiddleware = (roles: ERole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split("Bearer ")[1];

    if (!token) {
      throw new UnauthorizedError();
    }

    const verifiedResult = await jwtService.verifyJwt(token);

    if (!verifiedResult) {
      throw new UnauthorizedError();
    }

    const userRole = verifiedResult.payload.role as ERole;

    if (!roles.includes(userRole)) {
      throw new ForbiddenError();
    }

    res.locals.tokenPayload = {
      role: userRole as ERole,
      userId: verifiedResult.payload.userId,
    };

    next();
  };
};
