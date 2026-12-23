import ProtectedRoute from "@/components/layout/ProtectedRoute";
import AdminDashboard from "@/components/dashboard/AdminDashboard";

export default function Page() {
  return (
    <ProtectedRoute role="admin">
      <AdminDashboard />
    </ProtectedRoute>
  );
}
