import * as z from "zod";

export const productFullSchema = z.object({
  name: z
    .string()
    .min(3, "Product name must be at least 3 characters long")
    .max(150, "Product name is too long"),

  price: z.coerce
    .number({
      invalid_type_error: "Price must be a number",
    })
    .min(0.01, "Price must be greater than 0"),

  categoryId: z.string().regex(/^[0-9a-fA-F]{24}$/, "CategoryId must be a valid Mongo ObjectId"),
});