import { TSignedTokens } from "../../services/types/jwt-service.interface";

export interface ILoginUserCase {
  execute(payload: TLoginUserCasePayload): TLoginUserCaseResult;
}

export type TLoginUserCasePayload = {
  email: string;
  password: string;
};

export type TLoginUserCaseResult = Promise<TSignedTokens>;
