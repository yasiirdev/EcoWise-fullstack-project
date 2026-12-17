import { FiAlertCircle } from "react-icons/fi";

export default function FormError({ message }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      <FiAlertCircle className="mt-0.5 shrink-0" size={16} />
      {message}
    </p>
  );
}
