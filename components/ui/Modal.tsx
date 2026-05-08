export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
}: any) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-xl overflow-hidden">

      
        <div className="flex items-start justify-between px-6 py-5 border-b bg-gray-50">

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {title || "Modal Title"}
            </h2>

            {subtitle && (
              <p className="text-sm text-gray-500 mt-1">
                {subtitle}
              </p>
            )}
          </div>

          
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 text-xl leading-none"
          >
            ✕
          </button>

        </div>

   
        <div className="p-6">
          {children}
        </div>

      </div>
    </div>
  );
}