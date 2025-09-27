import { TUserInitFields, TUserPublic } from "../../entities/user/user.entity";

export interface ICreateUserCase {
  execute(payload: TCreateUserCasePayload): TCreateUserCaseResult;
}

export type TCreateUserCaseResult = Promise<TUserPublic>;
export type TCreateUserCasePayload = TUserInitFields;
