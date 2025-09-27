import { TUserPublic } from "../../entities/user/user.entity";

export interface IGetUserCase {
  execute(payload: TGetUserCasePayload): TGetUserCaseResult;
}

export type TGetUserCasePayload = {
  id?: string;
  email?: string;
};

export type TGetUserCaseResult = Promise<TUserPublic>;
