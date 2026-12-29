import { AlertCircle } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="card flex flex-col items-center border-chili-100 px-6 py-12 text-center">
      <AlertCircle className="h-10 w-10 text-chili-500" />
      <h3 className="mt-3 text-lg font-bold">We could not load this</h3>
      <p className="mt-1 max-w-md text-sm text-ink-soft">{message || "Please try again in a moment."}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-outline mt-5">
          Try again
        </button>
      )}
    </div>
  );
}
