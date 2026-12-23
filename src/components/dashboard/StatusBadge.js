const colors = {
  pending: "bg-gray-500",
  paid: "bg-yellow-600",
  approved: "bg-blue-600",
  completed: "bg-green-600",
  cancelled: "bg-red-600",
  success: "bg-green-600",
  failed: "bg-red-600",
  initiated: "bg-gray-500",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm text-white ${colors[status]}`}
    >
      {status}
    </span>
  );
}
