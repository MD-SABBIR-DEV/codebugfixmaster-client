import ProtectedRoute from "@/components/layout/ProtectedRoute";

export default function Page() {
  return (
    <ProtectedRoute role="student">
      <main className="p-6">student dashboard</main>
    </ProtectedRoute>
  );
}
