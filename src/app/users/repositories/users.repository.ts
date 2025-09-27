import { Repository } from "typeorm";
import { UserEntity } from "../entities/user/user.entity";
import { database } from "../../../infra/db";
import {
  IUsersRepository,
  TDeleteUserPayload,
  TGetUserPayload,
  TGetUsersPayload,
} from "./types/users-repository.interface";

class UsersRepository implements IUsersRepository {
  constructor(private usersTable: Repository<UserEntity>) {}

  public async getMany(payload: TGetUsersPayload): Promise<UserEntity[]> {
    const { limit: take, offset: skip } = payload;
    return await this.usersTable.find({ skip, take });
  }

  public async get(payload: TGetUserPayload): Promise<UserEntity | null> {
    const { id, email } = payload;
    return await this.usersTable.findOneBy({ id, email });
  }

  public async delete(payload: TDeleteUserPayload): Promise<void> {
    const { id } = payload;

    await this.usersTable.delete({ id });
  }

  public async save(userEntity: UserEntity): Promise<UserEntity> {
    return await this.usersTable.save(userEntity);
  }
}

export const usersRepository = new UsersRepository(
  database.getRepository(UserEntity),
);
