
import React from "react";

type InputProps = {
  label?: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function Input({
  label,
  error,
  ...props
}: InputProps) {
  return (
    <div className="w-full">

      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <input
        className={`w-full border rounded-lg px-3 py-2 text-sm outline-none transition
        focus:ring-2 focus:ring-black/20
        ${error ? "border-red-500" : "border-gray-300"}`}
        {...props}
      />

      {error && (
        <p className="text-xs text-red-500 mt-1">
          {error}
        </p>
      )}

    </div>
  );
}