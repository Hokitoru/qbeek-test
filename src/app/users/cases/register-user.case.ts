import { IUsersRepository } from "../repositories/types/users-repository.interface";
import { usersRepository } from "../repositories/users.repository";
import { UserEntity } from "../entities/user/user.entity";
import { IJwtService } from "../services/types/jwt-service.interface";
import { jwtService } from "../services/jwt.service";
import {
  IRegisterUserCase,
  TRegisterUserCasePayload,
  TRegisterUserCaseResult,
} from "./types/register-user-case.interface";
import { EmailTakenError } from "../errors";

class RegisterUserCase implements IRegisterUserCase {
  constructor(
    private usersRepository: IUsersRepository,
    private jwtService: IJwtService,
  ) {}

  public async execute(
    payload: TRegisterUserCasePayload,
  ): TRegisterUserCaseResult {
    const existedUser = await usersRepository.get({ email: payload.email });

    if (existedUser) {
      throw new EmailTakenError();
    }

    const userEntity = await UserEntity.register(payload);
    await this.usersRepository.save(userEntity);

    const signedTokens = await this.jwtService.getSignedTokens({
      userId: userEntity.id,
      role: userEntity.role,
    });

    return { user: userEntity.getPublic(), signedTokens };
  }
}

export const registerUserCase = new RegisterUserCase(
  usersRepository,
  jwtService,
);
