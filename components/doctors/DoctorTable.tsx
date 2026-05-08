"use client";

import Badge from "@/components/ui/Badge";
import Loader from "@/components/ui/Loader";
import { DateHelper } from "@/common/utils/dateHelper";

export default function DoctorTable({
  doctors = [],
  loading,
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  onAdd,
  onEdit,
  onDelete,
}: any) {

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

      
      <div className="flex items-center justify-between px-6 py-5 border-b bg-gray-50/60">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Doctors
          </h2>
          <p className="text-sm text-gray-500">
            Manage all registered doctors
          </p>
        </div>

        <button
          onClick={onAdd}
          className="bg-black text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-800 transition"
        >
          + Add Doctor
        </button>
      </div>

      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">

          <thead className="text-xs uppercase tracking-wider text-gray-500 bg-white border-b">
            <tr>
              <th className="px-6 py-4 text-left">#</th>
              <th className="px-6 py-4 text-left">Doctor</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Specialization</th>
              <th className="px-6 py-4 text-left">License</th>
              <th className="px-6 py-4 text-left">License Expiry</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            
            {loading ? (
              <tr>
                <td colSpan={8} className="text-center py-10">
                  <div className="flex justify-center items-center">
                    <Loader />
                  </div>
                </td>
              </tr>

            ) : doctors.length === 0 ? (

             
              <tr>
                <td colSpan={8} className="text-center py-10 text-gray-500">
                  No doctors found
                </td>
              </tr>

            ) : (

             
              doctors.map((d: any, index: number) => (
                <tr key={d.id} className="hover:bg-gray-50 transition">

                  
                  <td className="px-6 py-4 text-gray-700">
                    {(page - 1) * pageSize + index + 1}
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {d.fullName}
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {d.email}
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {d.specialization || "-"}
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {d.licenseNumber || "-"}
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {d.licenseExpiryDate
                      ? DateHelper.format(d.licenseExpiryDate)
                      : "-"}
                  </td>

                  <td className="px-6 py-4">
                    <Badge status={d.status} text={d.statusName} />
                  </td>

                  <td className="px-6 py-4 text-right space-x-3">
                    <button
                      onClick={() => onEdit(d)}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(d)}
                      className="text-sm text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))
            )}

          </tbody>
        </table>
      </div>

   
      {!loading && total > 0 && (
        <div className="flex items-center justify-between p-4 border-t">

       
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="border p-2 rounded text-sm"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={100}>100</option>
          </select>

          
          <div className="flex items-center gap-2">

            <button
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>

            <span className="text-sm">
              Page {page} of {totalPages || 1}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>

          </div>
        </div>
      )}

    </div>
  );
}