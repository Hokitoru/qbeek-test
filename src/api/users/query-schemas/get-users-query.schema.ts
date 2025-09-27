import z from "zod";

export const getUsersQuerySchema = z.object({
  limit: z.coerce.number().nonnegative().optional().default(10),
  offset: z.coerce.number().nonnegative().optional().default(0),
});
