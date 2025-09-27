import { ERole } from "../../types";
import { JWTVerifyResult } from "jose";

export interface IJwtService {
  getSignedTokens(params: TGetSignedTokensParams): Promise<TSignedTokens>;
  verifyJwt(token: string): TVerifyResult;
}

export type TVerifyResult = Promise<JWTVerifyResult | null>;

export type TSignedTokens = {
  access: string;
  refresh: string;
};

export type TGetSignedTokensParams = {
  userId: string;
  role: ERole;
};

export type TSignJWTParams = {
  payload: Record<string, unknown>;
  expirationTime: string;
};
