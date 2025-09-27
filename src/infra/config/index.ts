import { configSchema } from "./config.schema";

const loadConfiguration = (): TConfig => {
  const env: TConfig = {
    webServer: { port: Number(process.env.APP_PORT) },
    database: {
      user: process.env.POSTGRES_USER ?? "",
      password: process.env.POSTGRES_PASSWORD ?? "",
      db: process.env.POSTGRES_DB ?? "",
      port: Number(process.env.POSTGRES_PORT),
      host: process.env.POSTGRES_HOST ?? "",
    },
    jwt: {
      secret: process.env.JWT_SECRET ?? "",
      algorithm: process.env.JWT_ALGORITHM ?? "",
    },
  };

  return configSchema.parse(env);
};

export const config = loadConfiguration();

export type TConfig = {
  webServer: {
    port: number;
  };
  database: {
    user: string;
    password: string;
    db: string;
    port: number;
    host: string;
  };
  jwt: {
    secret: string;
    algorithm: string;
  };
};
