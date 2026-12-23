"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ role, children }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;
    if (!user)
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    else if (user.role !== role) router.replace(`/dashboard/${user.role}`);
  }, [user, loading, role, pathname, router]);

  if (loading || user?.role !== role)
    return <p className="p-6 animate-pulse">Loading...</p>;

  return (
    <>
      <header className="flex justify-between p-4 bg-card">
        <span>
          {user.name} ({user.role})
        </span>
        <button onClick={logout}>Logout</button>
      </header>
      {children}
    </>
  );
}
