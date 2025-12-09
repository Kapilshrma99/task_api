import { z } from "zod";

export const userZodSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  address: z.string().optional().nullable(),
  latitude: z
    .number()
    .min(-90, "Invalid latitude")
    .max(90, "Invalid latitude")
    .optional(),
  longitude: z
    .number()
    .min(-180, "Invalid longitude")
    .max(180, "Invalid longitude")
    .optional(),
  status: z.enum(["active", "inactive"]).optional().default("active"),
  register_at: z.preprocess((val) => {
    if (val == null) return new Date();
    return typeof val === "string" || val instanceof Date ? new Date(val) : val;
  }, z.date()),
  week_day: z
    .number()
    .int()
    .min(0)
    .max(6, "week_day must be between 0 and 6")
    .optional(),
});
