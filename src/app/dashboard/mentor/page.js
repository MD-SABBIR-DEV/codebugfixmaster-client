import ProtectedRoute from "@/components/layout/ProtectedRoute";

export default function Page() {
  return (
    <ProtectedRoute role="mentor">
      <main className="p-6">mentor dashboard</main>
    </ProtectedRoute>
  );
}
