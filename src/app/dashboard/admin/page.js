import ProtectedRoute from "@/components/layout/ProtectedRoute";

export default function Page() {
  return (
    <ProtectedRoute role="admin">
      <main className="p-6">admin dashboard</main>
    </ProtectedRoute>
  );
}
