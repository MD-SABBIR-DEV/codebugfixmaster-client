"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import GoogleButton from "./GoogleButton";

const input = "w-full rounded-lg border border-gray-500/40 bg-transparent p-3";

export default function AuthForm({ mode }) {
  const { signIn } = useAuth();
  const router = useRouter();
  const redirect = useSearchParams().get("redirect");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const user = await signIn(
        mode,
        Object.fromEntries(new FormData(e.currentTarget)),
      );
      const safe = redirect && /^\/(?![/\\])/.test(redirect);
      router.replace(safe ? redirect : `/dashboard/${user.role}`);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  async function handleGoogle(credential) {
    try {
      const user = await signIn("google", { credential });
      const safe = redirect && /^\/(?![/\\])/.test(redirect);
      router.replace(safe ? redirect : `/dashboard/${user.role}`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="min-h-screen grid place-items-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl bg-card p-6"
      >
        <h1 className="text-2xl font-bold">
          {isRegister ? "Create account" : "Welcome back"}
        </h1>
        {isRegister && (
          <input
            name="name"
            placeholder="Name"
            required
            minLength={2}
            className={input}
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className={input}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          minLength={6}
          className={input}
        />
        {error && <p className="text-red-500">{error}</p>}
        <button
          disabled={busy}
          className="w-full rounded-lg bg-primary p-3 text-white disabled:opacity-50"
        >
          {busy ? "Please wait..." : isRegister ? "Register" : "Login"}
        </button>
        <GoogleButton onCredential={handleGoogle} />
        <Link
          href={isRegister ? "/login" : "/register"}
          className="block text-center text-mint"
        >
          {isRegister ? "Already have an account? Login" : "New here? Register"}
        </Link>
      </form>
    </main>
  );
}
