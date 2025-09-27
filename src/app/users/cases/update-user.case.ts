import { IUsersRepository } from "../repositories/types/users-repository.interface";
import {
  IUpdateUserCase,
  TUpdateUserCasePayload,
  TUpdateUserCaseResult,
} from "./types/update-user-case.interface";
import { usersRepository } from "../repositories/users.repository";
import { UserEntity } from "../entities/user/user.entity";
import { EmailTakenError, UserNotFoundError } from "../errors";

class UpdateUserCase implements IUpdateUserCase {
  constructor(private usersRepository: IUsersRepository) {}

  public async execute(payload: TUpdateUserCasePayload): TUpdateUserCaseResult {
    const { id, ...userPayload } = payload;
    const user = await this.usersRepository.get({ id });

    if (!user) {
      throw new UserNotFoundError();
    }

    if (Object.keys(userPayload).length === 0) {
      return user;
    }

    await this.updateUser(userPayload, user);

    return user.getPublic();
  }

  private async updateUser(userPayload: TUserPayload, user: UserEntity) {
    const { name, email, role, password } = userPayload;

    if (email) {
      const userWithSameEmail = await this.usersRepository.get({
        email: userPayload.email,
      });

      if (userWithSameEmail) {
        throw new EmailTakenError();
      }

      user.setEmail(email);
    }

    if (name) {
      user.setName(name);
    }

    if (role) {
      user.setRole(role);
    }

    if (password) {
      await user.setPassword(password);
    }

    await this.usersRepository.save(user);
  }
}

export const updateUserCase = new UpdateUserCase(usersRepository);

type TUserPayload = Omit<TUpdateUserCasePayload, "id">;
