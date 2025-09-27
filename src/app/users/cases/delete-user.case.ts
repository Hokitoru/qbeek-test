import { usersRepository } from "../repositories/users.repository";
import { IUsersRepository } from "../repositories/types/users-repository.interface";
import {
  IDeleteUserCase,
  TDeleteUserCasePayload,
} from "./types/delete-user-case.interface";
import { UserNotFoundError } from "../errors";

class DeleteUserCase implements IDeleteUserCase {
  constructor(private usersRepository: IUsersRepository) {}

  public async execute(payload: TDeleteUserCasePayload): Promise<void> {
    const user = await this.usersRepository.get(payload);

    if (!user) {
      throw new UserNotFoundError();
    }

    await this.usersRepository.delete(payload);
  }
}

export const deleteUserCase = new DeleteUserCase(usersRepository);
