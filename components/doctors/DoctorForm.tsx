"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { doctorSchema, DoctorFormData } from "@/schemas/doctorSchema";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import SearchableSelect from "@/components/ui/SearchableSelect";
import { SPECIALIZATIONS } from "@/common/constants/specializations";

export default function DoctorForm({
  onSubmit,
  initialData,
  loading,
}: any) {
  const {
    register,
    handleSubmit,
    reset,
    watch,        // ✅ FIX 1
    setValue,     // ✅ FIX 2
    formState: { errors },
  } = useForm<DoctorFormData>({
    resolver: zodResolver(doctorSchema),
    defaultValues: {
      fullName: "",
      email: "",
      specialization: "",
      licenseNumber: "",
      licenseExpiryDate: "",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        fullName: initialData.fullName || "",
        email: initialData.email || "",
        specialization: initialData.specialization || "",
        licenseNumber: initialData.licenseNumber || "",
        licenseExpiryDate:
          initialData.licenseExpiryDate?.split("T")[0] || "",
      });
    } else {
      reset({
        fullName: "",
        email: "",
        specialization: "",
        licenseNumber: "",
        licenseExpiryDate: "",
      });
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

      <Input
        label="Full Name"
        placeholder="Enter full name"
        {...register("fullName")}
        error={errors.fullName?.message}
      />

      <Input
        label="Email"
        placeholder="Enter email"
        {...register("email")}
        error={errors.email?.message}
      />

      
      <SearchableSelect
        label="Specialization"
        options={SPECIALIZATIONS}
        value={watch("specialization")}   
        onChange={(val) =>
          setValue("specialization", val as string, {
            shouldValidate: true,
          })
        }
        error={errors.specialization?.message}
      />

      <Input
        label="License Number"
        placeholder="Enter license number"
        {...register("licenseNumber")}
        error={errors.licenseNumber?.message}
      />

      <Input
        type="date"
        label="License Expiry Date"
        {...register("licenseExpiryDate")}
        error={errors.licenseExpiryDate?.message}
      />

      <Button type="submit" loading={loading}>
        Save Doctor
      </Button>

    </form>
  );
}