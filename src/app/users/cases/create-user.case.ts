import { IUsersRepository } from "../repositories/types/users-repository.interface";
import {
  ICreateUserCase,
  TCreateUserCasePayload,
  TCreateUserCaseResult,
} from "./types/create-user-case.interface";
import { UserEntity } from "../entities/user/user.entity";
import { usersRepository } from "../repositories/users.repository";
import { EmailTakenError } from "../errors";

class CreateUserCase implements ICreateUserCase {
  constructor(private usersRepository: IUsersRepository) {}

  public async execute(payload: TCreateUserCasePayload): TCreateUserCaseResult {
    const existedUser = await usersRepository.get({ email: payload.email });

    if (existedUser) {
      throw new EmailTakenError();
    }

    const userEntity = await UserEntity.register(payload);
    await this.usersRepository.save(userEntity);

    return userEntity.getPublic();
  }
}

export const createUserCase = new CreateUserCase(usersRepository);
