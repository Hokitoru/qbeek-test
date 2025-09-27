import { UserEntity } from "../../entities/user/user.entity";
import { TGetUserCasePayload } from "../../cases/types/get-user-case.interface";
import { TGetUsersCasePayload } from "../../cases/types/get-users-case.interface";
import { TDeleteUserCasePayload } from "../../cases/types/delete-user-case.interface";

export interface IUsersRepository {
  get(payload: TGetUserPayload): Promise<UserEntity | null>;
  getMany(payload: TGetUsersPayload): Promise<UserEntity[]>;
  delete(payload: TDeleteUserPayload): Promise<void>;
  save(userEntity: UserEntity): Promise<UserEntity>;
}

export type TGetUsersPayload = TGetUsersCasePayload;
export type TGetUserPayload = TGetUserCasePayload;
export type TDeleteUserPayload = TDeleteUserCasePayload;
