import { z } from "zod";

export const doctorSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),

  email: z
    .string()
    .email("Invalid email address"),

  specialization: z
    .string()
    .min(2, "Specialization is required"),

  licenseNumber: z
    .string()
    .min(5, "License number must be at least 5 characters"),

  licenseExpiryDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Invalid date format",
    }),
});

export type DoctorFormData = z.infer<typeof doctorSchema>;