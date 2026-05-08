import Input from "@/components/ui/Input";

type Props = {
  filters: {
    search: string;
    status: number | null;
  };
  setFilters: (val: any) => void;
};

export default function DoctorFilters({ filters, setFilters }: Props) {
  return (
    <div className="flex flex-col md:flex-row gap-3 mb-5">
      <Input
        placeholder="Search by name or license..."
        value={filters.search}
        onChange={(e) =>
          setFilters((prev: any) => ({
            ...prev,
            search: e.target.value,
          }))
        }
      />

      <select
        value={filters.status ?? ""}
        onChange={(e) =>
          setFilters((prev: any) => ({
            ...prev,
            status: e.target.value ? Number(e.target.value) : null,
          }))
        }
        className="border rounded-lg px-3 py-2 text-sm w-full md:w-48"
      >
        <option value="">All Status</option>
        <option value="1">Active</option>
        <option value="2">Expired</option>
        <option value="3">Suspended</option>
      </select>
    </div>
  );
}
