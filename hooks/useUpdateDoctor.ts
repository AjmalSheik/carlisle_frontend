"use client";

import { useState } from "react";
import { doctorService } from "@/services/doctorService";

export const useUpdateDoctor = () => {
  const [loading, setLoading] = useState(false);

  const updateDoctor = async (payload: any) => {
    try {
      setLoading(true);

      const res = await doctorService.updateDoctor(payload);

      return res?.data;

    } catch (error: any) {
      console.error("Update Doctor Failed:", error);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to update doctor";

      throw new Error(message);

    } finally {
      setLoading(false);
    }
  };

  return {
    updateDoctor,
    loading,
  };
};