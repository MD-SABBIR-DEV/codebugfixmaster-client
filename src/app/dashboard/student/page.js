import ProtectedRoute from "@/components/layout/ProtectedRoute";
import StudentDashboard from "@/components/dashboard/StudentDashboard";

export default function Page() {
  return (
    <ProtectedRoute role="student">
      <StudentDashboard />
    </ProtectedRoute>
  );
}
