import { DataSource } from "typeorm";
import { config } from "../config";
import { UserEntity } from "../../app/users/entities/user/user.entity";

export const database = new DataSource({
  type: "postgres",
  host: config.database.host,
  port: config.database.port,
  username: config.database.user,
  password: config.database.password,
  database: config.database.db,
  logging: false,
  migrations: [],
  subscribers: [],
  entities: [UserEntity],
  synchronize: true,
});
