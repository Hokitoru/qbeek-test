import { TUserPublic } from "../../entities/user/user.entity";

export interface IGetUsersCase {
  execute(payload: TGetUsersCasePayload): TGetUsersCaseResult;
}

export type TGetUsersCaseResult = Promise<TUserPublic[]>;

export type TGetUsersCasePayload = {
  limit?: number;
  offset?: number;
};
