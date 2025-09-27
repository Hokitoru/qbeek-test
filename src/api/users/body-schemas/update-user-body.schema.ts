import { createUserBodySchema } from "./create-user-body.schema";

export const updateUserAdminBodySchema = createUserBodySchema
  .omit({ password: true })
  .partial();

export const updateUserManagerBodySchema = createUserBodySchema
  .omit({ password: true, role: true })
  .partial();
