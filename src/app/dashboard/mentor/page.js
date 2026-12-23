import ProtectedRoute from "@/components/layout/ProtectedRoute";
import MentorDashboard from "@/components/dashboard/MentorDashboard";

export default function Page() {
  return (
    <ProtectedRoute role="mentor">
      <MentorDashboard />
    </ProtectedRoute>
  );
}
