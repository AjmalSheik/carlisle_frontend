
import { useEffect } from "react";

export default function Toast({
  message,
  type = "error",
  onClose,
}: any) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000); 

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed top-5 right-5 z-[9999] flex items-start gap-3 px-4 py-3 rounded-lg shadow-lg text-sm text-white
      ${type === "error" ? "bg-red-600" : "bg-green-600"}`}
    >
      <div className="max-w-xs">{message}</div>

     
      <button
        onClick={onClose}
        className="text-white/80 hover:text-white text-lg leading-none"
      >
        ✕
      </button>
    </div>
  );
}