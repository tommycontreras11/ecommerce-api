import z from "zod";

export const createCategorySchema = z.object({
  name: z
    .string({ error: "Name is required" })
    .trim()
    .max(120, { error: "Max length is 120" }),
  description: z.string().trim().optional(),
  parentUuid: z
    .uuid({ version: "v4", error: "Parent uuid is required" })
    .optional(),
});

export const updateCategorySchema = z
  .object({
    name: z
      .string({ error: "Name is required" })
      .trim()
      .max(120, { error: "Max length is 120" }),
    description: z.string().trim().optional(),
    parentUuid: z
      .uuid({ version: "v4", error: "Parent uuid is required" })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    error: "At least one field must be provided",
  });

export type CreateCategory = z.infer<typeof createCategorySchema>;
export type UpdateCategory = z.infer<typeof updateCategorySchema>;
