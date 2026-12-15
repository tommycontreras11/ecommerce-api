import z from "zod";
import { createUserBaseSchema } from "../users/users.validation.js";

export const signInSchema = z.object({
  email: z.email({ error: "Email is required" }).trim(),
  password: z.string({ error: "Password is required" }).trim(),
});

export const signUpSchema = createUserBaseSchema;

export type SignIn = z.infer<typeof signInSchema>;
export type SignUp = z.infer<typeof signUpSchema>;
