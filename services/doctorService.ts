import * as api from "../api/doctorApi";

export const doctorService = {
  fetchDoctors: async (filters: any) => {
    const res = await api.getDoctors(filters.search, filters.status);
    return res.data;
  },

  createDoctor: async (data: any) => {
    const res = await api.createDoctor(data);
    return res.data;
  },

  updateDoctor: async (data: any) => {
    const res = await api.updateDoctor(data);
    return res.data;
  },
  deleteDoctor: async (id: string) => {
  const res = await api.deleteDoctor({ id });
  return res.data;
},
};