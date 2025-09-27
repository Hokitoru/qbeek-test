import { Column, Entity, PrimaryColumn } from "typeorm";
import { ERole } from "../../types";
import {
  generateSalt,
  hash,
  verifyPassword,
} from "../../../../lib/cryptography";
import { uuid } from "uuidv4";

@Entity()
export class UserEntity {
  private readonly SALT_LENGTH = 10;

  @PrimaryColumn({ type: "uuid", name: "id", unique: true })
  id!: string;

  @Column({ type: "varchar", name: "name", length: 255 })
  name!: string;

  @Column({ unique: true, name: "email", type: "varchar", length: 255 })
  email!: string;

  @Column({ name: "role", type: "enum", enum: ERole })
  role!: ERole;

  @Column({ name: "hashed_password", type: "varchar", length: 255 })
  hashedPassword!: string;

  static async register(payload: TUserInitFields): Promise<UserEntity> {
    const user = new UserEntity({ ...payload, hashedPassword: "" });
    await user.setPassword(payload.password);
    return user;
  }

  constructor(userFields?: TUserFields) {
    if (userFields) {
      this.id = userFields.id ?? uuid();
      this.name = userFields.name;
      this.email = userFields.email;
      this.role = userFields.role;
      this.hashedPassword = userFields.hashedPassword;
    }
  }

  public async setPassword(password: string): Promise<void> {
    const salt = await generateSalt(this.SALT_LENGTH);
    this.hashedPassword = await hash(password, salt);
  }

  public setName(name: string): void {
    this.name = name;
  }

  public setEmail(email: string): void {
    this.email = email;
  }

  public setRole(role: ERole): void {
    this.role = role;
  }

  public getPublic(): TUserPublic {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      role: this.role,
    };
  }

  public async verifyCredentials(
    email: string,
    password: string,
  ): Promise<boolean> {
    if (this.email !== email) {
      return false;
    }

    return await verifyPassword(password, this.hashedPassword);
  }
}

export type TUserPublic = Omit<TUserFields, "hashedPassword">;

export type TUserFields = {
  id?: string;
  name: string;
  email: string;
  role: ERole;
  hashedPassword: string;
};

export type TUserInitFields = {
  name: string;
  email: string;
  role: ERole;
  password: string;
};
