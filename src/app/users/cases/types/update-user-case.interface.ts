import { TUserInitFields, TUserPublic } from "../../entities/user/user.entity";

export interface IUpdateUserCase {
  execute(payload: TUpdateUserCasePayload): TUpdateUserCaseResult;
}

export type TUpdateUserCasePayload = Partial<TUserInitFields> & { id: string };
export type TUpdateUserCaseResult = Promise<TUserPublic>;
