import {
  IGetUsersCase,
  TGetUsersCasePayload,
  TGetUsersCaseResult,
} from "./types/get-users-case.interface";
import { IUsersRepository } from "../repositories/types/users-repository.interface";
import { usersRepository } from "../repositories/users.repository";

class GetUsersCase implements IGetUsersCase {
  constructor(private usersRepository: IUsersRepository) {}

  public async execute(payload: TGetUsersCasePayload): TGetUsersCaseResult {
    const users = await this.usersRepository.getMany(payload);
    return users.map((user) => user.getPublic());
  }
}

export const getUsersCase = new GetUsersCase(usersRepository);
