
import { useEffect, useRef, useState } from "react";

type Option = {
  label: string;
  value: string | number;
};

type Props = {
  label?: string;
  value?: string | number;
  options: Option[];
  placeholder?: string;
  error?: string;
  onChange: (value: string | number) => void;
};

export default function SearchableSelect({
  label,
  value,
  options,
  placeholder = "Select...",
  error,
  onChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full relative" ref={ref}> {/* ✅ IMPORTANT */}

      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      
      <div
        onClick={() => setOpen(!open)}
        className={`border rounded-lg px-3 py-2 text-sm cursor-pointer flex justify-between items-center
        ${error ? "border-red-500" : "border-gray-300"}`}
      >
        <span className={selected ? "" : "text-gray-400"}>
          {selected ? selected.label : placeholder}
        </span>
        <span>▾</span>
      </div>

      
      {open && (
        <div className="absolute z-50 mt-1 w-full bg-white border rounded-lg shadow-lg max-h-60 overflow-auto">

        
          <input
            className="w-full px-3 py-2 border-b text-sm outline-none"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

         
          {filtered.map((opt) => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
                setSearch("");
              }}
              className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
            >
              {opt.label}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="px-3 py-2 text-sm text-gray-400">
              No results
            </div>
          )}

        </div>
      )}

      {error && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}

    </div>
  );
}