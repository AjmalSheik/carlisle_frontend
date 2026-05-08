"use client";

import { useState } from "react";
import { doctorService } from "@/services/doctorService";

export const useCreateDoctor = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const createDoctor = async (payload: any) => {
    try {
      setLoading(true);
      setError(null);

      const res = await doctorService.createDoctor(payload);

      return res?.data;

    } catch (err: any) {
      setError(err);
      console.error("Create Doctor Failed:", err);
      throw err;

    } finally {
      setLoading(false);
    }
  };

  return {
    createDoctor,
    loading,
    error,
  };
};