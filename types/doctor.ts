import { doctorSchema } from "@/schemas/doctorSchema";
import z from "zod";

export type DoctorFilters = {
  search?: string | null;
  status?: number | null;
};

export type DoctorFormData = z.infer<typeof doctorSchema>;