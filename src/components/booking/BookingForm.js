"use client";
import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

const SLOTS = ["10:00", "11:00", "15:00", "16:00", "20:00", "21:00"];
const field = "w-full rounded-lg border border-gray-500/40 bg-card p-3";
const main = "w-full rounded-lg bg-primary p-3 text-white disabled:opacity-40";

export default function BookingForm({ serviceId }) {
  const { user, loading } = useAuth();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    problem: "",
    tried: "",
    date: "",
    slot: "",
  });
  const [bookingId, setBookingId] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [minDate] = useState(() =>
    new Date(Date.now() + 86400000).toLocaleDateString("en-CA", {
      timeZone: "Asia/Dhaka",
    }),
  );

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function pay() {
    setBusy(true);
    setError("");
    try {
      let id = bookingId;
      if (!id) {
        const booking = await api("/bookings", {
          method: "POST",
          body: { serviceId, ...form },
        });
        id = booking._id;
        setBookingId(id);
      }
      const { url } = await api(`/payments/init/${id}`, { method: "POST" });
      window.location.assign(url);
    } catch (err) {
      setError(
        err.message === "Already exists"
          ? "এই slot নেওয়া হয়ে গেছে, অন্যটা বাছো।"
          : err.message,
      );
      setBusy(false);
    }
  }

  if (loading) return <p className="animate-pulse">Loading...</p>;
  if (!user)
    return (
      <Link
        href={`/login?redirect=/services/${serviceId}`}
        className={`${main} block h-fit text-center`}
      >
        Login to book
      </Link>
    );
  if (user.role !== "student") return <p>শুধু student booking করতে পারে।</p>;

  return (
    <div className="space-y-3 rounded-2xl bg-card p-5">
      <p className="text-mint">ধাপ {step} / 3</p>

      {step === 1 && (
        <>
          <textarea
            name="problem"
            value={form.problem}
            onChange={set}
            placeholder="সমস্যা কী? (অন্তত ১০ অক্ষর)"
            className={field}
          />
          <textarea
            name="tried"
            value={form.tried}
            onChange={set}
            placeholder="নিজে কী চেষ্টা করেছ?"
            className={field}
          />
          <button
            className={main}
            disabled={
              form.problem.trim().length < 10 || form.tried.trim().length < 10
            }
            onClick={() => setStep(2)}
          >
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            type="date"
            name="date"
            min={minDate}
            value={form.date}
            onChange={set}
            className={field}
          />
          <select
            name="slot"
            value={form.slot}
            onChange={set}
            className={field}
          >
            <option value="">Slot বাছো</option>
            {SLOTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button
            className={main}
            disabled={!form.date || !form.slot}
            onClick={() => setStep(3)}
          >
            Next
          </button>
          <button onClick={() => setStep(1)}>← Back</button>
        </>
      )}

      {step === 3 && (
        <>
          <p>
            {form.date}, {form.slot}
          </p>
          <p className="opacity-70">{form.problem}</p>
          <button className={main} disabled={busy} onClick={pay}>
            {busy ? "Please wait..." : "Pay now"}
          </button>
          {!bookingId && (
            <button
              onClick={() => {
                setError("");
                setStep(2);
              }}
            >
              ← Back
            </button>
          )}
        </>
      )}

      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
