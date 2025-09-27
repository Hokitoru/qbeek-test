import z from "zod";
import { ERole } from "../../../app/users/types";

export const createUserBodySchema = z.object({
  name: z.string().max(255).nonempty(),
  email: z.email().max(255),
  role: z.enum(ERole),
  password: z.string().min(8).max(255),
});
