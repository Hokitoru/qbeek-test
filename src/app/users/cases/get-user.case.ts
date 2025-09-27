import {
  IGetUserCase,
  TGetUserCasePayload,
  TGetUserCaseResult,
} from "./types/get-user-case.interface";
import { IUsersRepository } from "../repositories/types/users-repository.interface";
import { usersRepository } from "../repositories/users.repository";
import { UserNotFoundError } from "../errors";

class GetUserCase implements IGetUserCase {
  constructor(private usersRepository: IUsersRepository) {}

  public async execute(payload: TGetUserCasePayload): TGetUserCaseResult {
    const user = await this.usersRepository.get(payload);

    if (!user) {
      throw new UserNotFoundError();
    }

    return user.getPublic();
  }
}

export const getUserCase = new GetUserCase(usersRepository);
