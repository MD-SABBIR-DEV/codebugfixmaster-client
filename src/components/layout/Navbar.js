"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 bg-card p-4">
      <Link href="/" className="text-lg font-bold">
        CodeBug<span className="text-mint">Fix</span>
      </Link>
      <div className="flex items-center gap-4">
        <Link href="/services">Services</Link>
        {user ? (
          <>
            <Link href={`/dashboard/${user.role}`}>Dashboard</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <Link href="/login">Login</Link>
        )}
        <button
          aria-label="Toggle theme"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          🌓
        </button>
      </div>
    </nav>
  );
}
