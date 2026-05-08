"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import DoctorTable from "@/components/doctors/DoctorTable";
import DoctorFilters from "@/components/doctors/DoctorFilters";
import Modal from "@/components/ui/Modal";
import DoctorForm from "@/components/doctors/DoctorForm";

import { useDoctors } from "@/hooks/useDoctors";
import { useCreateDoctor } from "@/hooks/useCreateDoctor";
import { useUpdateDoctor } from "@/hooks/useUpdateDoctor";
import { useDeleteDoctor } from "@/hooks/useDeleteDoctor";

export default function DoctorsPage() {

 
  const [filters, setFilters] = useState({
    search: "",
    status: null,
  });

 
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

 
  useEffect(() => {
    setPage(1);
  }, [filters]);

  const { data, loading, fetchDoctors } = useDoctors(filters);

  
  const paginatedData = data.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const totalPages = Math.ceil(data.length / pageSize);

  
  const { createDoctor } = useCreateDoctor();
  const { updateDoctor } = useUpdateDoctor();
  const { deleteDoctor } = useDeleteDoctor();

  const [open, setOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);

  const handleAdd = () => {
    setSelectedDoctor(null);
    setOpen(true);
  };

  const handleEdit = (doctor: any) => {
    setSelectedDoctor(doctor);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedDoctor(null);
  };

  const handleSubmit = async (form: any) => {
    try {
      if (selectedDoctor?.id) {
        await updateDoctor({
          id: selectedDoctor.id,
          ...form,
        });

        toast.success("Doctor updated successfully");
      } else {
        await createDoctor(form);

        toast.success("Doctor created successfully");
      }

      setOpen(false);
      setSelectedDoctor(null);

      await fetchDoctors();
    } catch (error: any) {
      toast.error(error?.message || "Something went wrong");
    }
  };

  const handleDelete = async (doctor: any) => {
    try {
      await deleteDoctor(doctor.id);

      toast.success("Doctor deleted successfully");

      await fetchDoctors();
    } catch (error: any) {
      toast.error(error?.message || "Delete failed");
    }
  };

  return (
    <div className="p-6">

    
      <DoctorFilters filters={filters} setFilters={setFilters} />

     
      <DoctorTable
        doctors={paginatedData}
        loading={loading}
        page={page}
        pageSize={pageSize}
        total={data.length}
        onPageChange={setPage}
        onPageSizeChange={(size: number) => {
          setPageSize(size);
          setPage(1);
        }}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    

     
      <Modal
        open={open}
        onClose={handleClose}
        title={selectedDoctor ? "Edit Doctor" : "Add Doctor"}
        subtitle="Fill in the doctor details below"
      >
        <DoctorForm
          initialData={selectedDoctor}
          onSubmit={handleSubmit}
        />
      </Modal>

    </div>
  );
}