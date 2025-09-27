import { Request, Response } from "express";
import { getUsersQuerySchema } from "./query-schemas/get-users-query.schema";
import { userIdParamsSchema } from "./params-schemas/user-id-params.schema";
import { loginUserBodySchema } from "./body-schemas/login-user-body.schema";
import { createUserBodySchema } from "./body-schemas/create-user-body.schema";
import { getUsersCase } from "../../app/users/cases/get-users.case";
import { getUserCase } from "../../app/users/cases/get-user.case";
import { deleteUserCase } from "../../app/users/cases/delete-user.case";
import { createUserCase } from "../../app/users/cases/create-user.case";
import { updateUserCase } from "../../app/users/cases/update-user.case";
import { loginUserCase } from "../../app/users/cases/login-user.case";
import { registerUserCase } from "../../app/users/cases/register-user.case";
import { ERole } from "../../app/users/types";
import { ForbiddenError } from "../../shared/errors";
import {
  updateUserAdminBodySchema,
  updateUserManagerBodySchema,
} from "./body-schemas/update-user-body.schema";

class UserController {
  public async getUsers(req: Request, res: Response): Promise<void> {
    const query = getUsersQuerySchema.parse(req.query);

    const users = await getUsersCase.execute(query);

    res.status(200).send({ users });
  }

  public async getUser(req: Request, res: Response): Promise<void> {
    const params = userIdParamsSchema.parse(req.params);

    const user = await getUserCase.execute(params);

    res.status(200).send({ user });
  }

  public async createUser(req: Request, res: Response): Promise<void> {
    const body = createUserBodySchema.parse(req.body);

    const user = await createUserCase.execute(body);

    res.status(201).send({ user });
  }

  public async deleteUser(req: Request, res: Response): Promise<void> {
    const params = userIdParamsSchema.parse(req.params);

    const tokenPayload: TTokenPayload = res.locals.tokenPayload;

    if (tokenPayload.role !== ERole.ADMIN) {
      throw new ForbiddenError();
    }

    await deleteUserCase.execute(params);

    res.status(204).send();
  }

  public async updateUser(req: Request, res: Response) {
    const tokenPayload: TTokenPayload = res.locals.tokenPayload;
    const params = userIdParamsSchema.parse(req.params);
    const body = (
      tokenPayload.role === ERole.ADMIN
        ? updateUserAdminBodySchema
        : updateUserManagerBodySchema
    ).parse(req.body);

    if (
      tokenPayload.role !== ERole.ADMIN &&
      tokenPayload.userId !== params.id
    ) {
      throw new ForbiddenError();
    }

    const user = await updateUserCase.execute({ ...params, ...body });

    res.status(200).send({ user });
  }

  public async loginUser(req: Request, res: Response) {
    const body = loginUserBodySchema.parse(req.body);

    const signedTokens = await loginUserCase.execute(body);

    res.status(200).send({ signedTokens });
  }

  public async registerUser(req: Request, res: Response) {
    const body = createUserBodySchema.parse(req.body);

    const result = await registerUserCase.execute(body);

    res.status(201).send(result);
  }
}

export const userController = new UserController();

export type TTokenPayload = { userId: string; role: ERole };
