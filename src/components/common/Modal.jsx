// Corrected

// "use client";
// import { useEffect } from "react";
// import { X } from "lucide-react";

// export default function Modal({ open, onClose, title, children, wide = false }) {
//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => e.key === "Escape" && onClose();
//     document.addEventListener("keydown", onKey);
//     document.body.style.overflow = "hidden";
//     return () => {
//       document.removeEventListener("keydown", onKey);
//       document.body.style.overflow = "";
//     };
//   }, [open, onClose]);

//   if (!open) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-pine-900/60 p-4 sm:items-center" onMouseDown={onClose}>
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-label={title}
//         onMouseDown={(e) => e.stopPropagation()}
//         className={`my-8 w-full rounded-xl bg-white shadow-lift ${wide ? "max-w-3xl" : "max-w-lg"}`}
//       >
//         <div className="flex items-center justify-between border-b border-line px-5 py-4">
//           <h2 className="text-lg font-bold">{title}</h2>
//           <button onClick={onClose} className="rounded-md p-1 text-ink-soft hover:bg-pine-50" aria-label="Close">
//             <X className="h-5 w-5" />
//           </button>
//         </div>
//         <div className="p-5">{children}</div>
//       </div>
//     </div>
//   );
// }

// on test
"use client";
import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center overflow-y-auto bg-pine-900/60 p-4 py-6 sm:p-6"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
        className={`my-auto flex max-h-[calc(100vh-3rem)] w-full flex-col overflow-hidden rounded-xl bg-white shadow-lift ${
          wide ? "max-w-3xl" : "max-w-lg"
        }`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg font-bold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-ink-soft hover:bg-pine-50"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}