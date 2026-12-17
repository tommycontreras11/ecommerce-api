import z from "zod";

export const createCategorySchema = z.object({
  name: z
    .string({ error: "Name is required" })
    .trim()
    .max(120, { error: "Max length is 120" }),
  description: z.string().trim().optional(),
  parent_uuid: z
    .uuid({ version: "v4", error: "Must be a valid uuid" })
    .optional(),
});

export const updateCategorySchema = z
  .object({
    name: z
      .string({ error: "Name is required" })
      .trim()
      .max(120, { error: "Max length is 120" }),
    description: z.string().trim().optional(),
    parent_uuid: z
      .uuid({ version: "v4", error: "Must be a valid uuid" })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    error: "At least one field must be provided",
  });

export type CreateCategory = z.infer<typeof createCategorySchema>;
export type UpdateCategory = z.infer<typeof updateCategorySchema>;
