"use client";

import { useState } from "react";
import { doctorService } from "@/services/doctorService";

export const useDeleteDoctor = () => {
  const [loading, setLoading] = useState(false);

  const deleteDoctor = async (id: string) => {
    try {
      setLoading(true);

      const res = await doctorService.deleteDoctor(id);

      return res?.data;

    } finally {
      setLoading(false);
    }
  };

  return { deleteDoctor, loading };
};