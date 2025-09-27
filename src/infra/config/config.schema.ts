import z from "zod";

export const configSchema = z.object({
  webServer: z.object({ port: z.number().positive() }),
  database: z.object({
    user: z.string().min(1).max(255),
    password: z.string().min(1).max(255),
    db: z.string().min(1).max(255),
    port: z.number().positive(),
    host: z.string().min(1),
  }),
  jwt: z.object({
    secret: z.string().min(1).max(255),
    algorithm: z.string().min(1).max(255),
  }),
});
