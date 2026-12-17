import { FiAlertCircle } from "react-icons/fi";

// Loading text or an error with a retry button, for data fetched from the backend
export default function StatusMessage({ status, error, onRetry }) {
  if (status === "failed") {
    return (
      <div
        role="alert"
        className="flex flex-col items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="flex items-center gap-2">
          <FiAlertCircle className="shrink-0" size={16} />
          {error}
        </span>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-xl border border-red-300 px-4 py-1.5 font-semibold hover:bg-red-100"
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  return <p className="text-sm text-slate-500">Loading your data...</p>;
}
