import { config } from "../../../infra/config";
import * as jose from "jose";
import {
  IJwtService,
  TGetSignedTokensParams,
  TSignedTokens,
  TSignJWTParams,
  TVerifyResult,
} from "./types/jwt-service.interface";

class JwtService implements IJwtService {
  constructor(
    private readonly JWT_SECRET: string,
    private readonly JWT_ALGORITHM: string,
  ) {}

  public async getSignedTokens(
    params: TGetSignedTokensParams,
  ): Promise<TSignedTokens> {
    const { userId, role } = params;

    const [access, refresh] = await Promise.all([
      this.createSignToken({
        payload: { userId, role },
        expirationTime: "1h",
      }),
      this.createSignToken({
        payload: { userId },
        expirationTime: "30d",
      }),
    ]);

    return {
      access,
      refresh,
    };
  }

  private async createSignToken(params: TSignJWTParams): Promise<string> {
    return new jose.SignJWT(params.payload)
      .setProtectedHeader({ alg: this.JWT_ALGORITHM })
      .setIssuedAt()
      .setExpirationTime(params.expirationTime)
      .sign(Buffer.from(this.JWT_SECRET, "base64"));
  }

  public async verifyJwt(token: string): TVerifyResult {
    try {
      return await jose.jwtVerify(
        token,
        Buffer.from(this.JWT_SECRET, "base64"),
      );
    } catch (_e) {
      return null;
    }
  }
}

export const jwtService = new JwtService(
  config.jwt.secret,
  config.jwt.algorithm,
);
