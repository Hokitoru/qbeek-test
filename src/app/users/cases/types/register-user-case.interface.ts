import { TUserInitFields, TUserPublic } from "../../entities/user/user.entity";
import { TSignedTokens } from "../../services/types/jwt-service.interface";

export interface IRegisterUserCase {
  execute(payload: TRegisterUserCasePayload): TRegisterUserCaseResult;
}

export type TRegisterUserCasePayload = TUserInitFields;

export type TRegisterUserCaseResult = Promise<{
  user: TUserPublic;
  signedTokens: TSignedTokens;
}>;
