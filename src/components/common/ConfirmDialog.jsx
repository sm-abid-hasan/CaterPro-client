"use client";
import { AlertTriangle } from "lucide-react";
import Modal from "./Modal";

// Used before risky actions: deleting packages, cancelling bookings, ...
export default function ConfirmDialog({ open, title, message, confirmText = "Confirm", danger = false, loading = false, onConfirm, onCancel }) {
  return (
    <Modal open={open} onClose={loading ? () => {} : onCancel} title={title}>
      <div className="flex gap-3">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${danger ? "bg-chili-100 text-chili-600" : "bg-turmeric-100 text-turmeric-600"}`}>
          <AlertTriangle className="h-5 w-5" />
        </span>
        <p className="pt-1.5 text-sm text-ink-soft">{message}</p>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <button className="btn-outline" onClick={onCancel} disabled={loading}>Keep it</button>
        <button className={danger ? "btn-danger" : "btn-primary"} onClick={onConfirm} disabled={loading}>
          {loading ? "Please wait..." : confirmText}
        </button>
      </div>
    </Modal>
  );
}
