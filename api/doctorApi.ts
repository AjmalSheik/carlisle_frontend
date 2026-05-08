import http from "./httpClient";

// GET doctors
export const getDoctors = (search: string | null, status: number | null) => {
  return http.post("/api/Doctor/GetDoctors", {
    search: search ?? null,
    status: status ?? null,
  });
};


export const createDoctor = (data: any) => {
  return http.post("/api/Doctor/CreateDoctor", data);
};


export const updateDoctor = (data: any) => {
  return http.post("/api/Doctor/UpdateDoctor", data);
};

export const deleteDoctor = (data: { id: string }) => {
  return http.post("/api/Doctor/DeleteDoctor",data);
};