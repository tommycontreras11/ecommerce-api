import z from "zod";

export const uuidSchema = z.object({
  uuid: z.uuid({ version: "v4", error: "Must be an uuid" }).trim(),
});