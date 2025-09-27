import { IUsersRepository } from "../repositories/types/users-repository.interface";
import { IJwtService } from "../services/types/jwt-service.interface";
import { usersRepository } from "../repositories/users.repository";
import { jwtService } from "../services/jwt.service";
import {
  ILoginUserCase,
  TLoginUserCasePayload,
  TLoginUserCaseResult,
} from "./types/login-user-case.interface";
import { UserNotFoundError, UserWrongPasswordError } from "../errors";

class LoginUserCase implements ILoginUserCase {
  constructor(
    private usersRepository: IUsersRepository,
    private jwtService: IJwtService,
  ) {}

  public async execute(payload: TLoginUserCasePayload): TLoginUserCaseResult {
    const { email, password } = payload;

    const existedUser = await this.usersRepository.get({ email });

    if (!existedUser) {
      throw new UserNotFoundError();
    }

    const isVerifiedPassword = await existedUser.verifyCredentials(
      email,
      password,
    );

    if (!isVerifiedPassword) {
      throw new UserWrongPasswordError();
    }

    return await this.jwtService.getSignedTokens({
      userId: existedUser.id,
      role: existedUser.role,
    });
  }
}

export const loginUserCase = new LoginUserCase(usersRepository, jwtService);
