"use client";

import { useEffect, useState, useCallback } from "react";
import { doctorService } from "@/services/doctorService";
import { DoctorFilters } from "@/types/doctor";

export const useDoctors = (filters: DoctorFilters) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true); 


  const fetchDoctors = useCallback(async () => {
    try {
      setLoading(true);

      const res = await doctorService.fetchDoctors({
        search: filters?.search ?? null,
        status: filters?.status ?? null,
      });

      setData(res.data || []);
    } catch (err) {
      console.error("ERROR:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [filters?.search, filters?.status]);


  useEffect(() => {
    const timer = setTimeout(() => {
      fetchDoctors();
    }, 400);

    return () => clearTimeout(timer);
  }, [fetchDoctors]);

  return {
    data,
    loading,
    fetchDoctors,
  };
};