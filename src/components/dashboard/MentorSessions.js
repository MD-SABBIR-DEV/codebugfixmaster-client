"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import StatusBadge from "./StatusBadge";

const field = "w-full rounded-lg border border-gray-500/40 bg-card p-3";

export default function MentorSessions() {
  const { data, error, reload } = useApi("/bookings/mine");
  const [message, setMessage] = useState("");

  async function patch(path, body) {
    setMessage("");
    try {
      await api(`/bookings/${path}`, { method: "PATCH", body });
      reload();
    } catch (err) { setMessage(err.message); }
  }

  function prescribe(e, id) {
    e.preventDefault();
    patch(`${id}/prescription`, Object.fromEntries(new FormData(e.currentTarget)));
  }

  if (error) return <p className="text-red-500">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  if (!data.length) return <p>এখনো কোনো session নেই।</p>;

  return (
    <div className="space-y-3">
      {message && <p className="text-red-500">{message}</p>}
      {data.map((b) => (
        <div key={b._id} className="rounded-2xl bg-card p-5">
          <div className="flex justify-between gap-2">
            <strong>{b.student?.name} · {b.service?.title}</strong>
            <StatusBadge status={b.status} />
          </div>
          <p className="opacity-70">{b.date}, {b.slot}</p>
          <p>সমস্যা: {b.problem}</p>
          <p>চেষ্টা: {b.tried}</p>

          {b.status === "paid" && (
            <div className="mt-3 flex gap-3">
              <button onClick={() => patch(`${b._id}/status`, { status: "approved" })} className="rounded-lg bg-primary px-4 py-2 text-white">Approve</button>
              <button onClick={() => patch(`${b._id}/status`, { status: "cancelled" })} className="text-red-500">Decline</button>
            </div>
          )}

          {b.status === "approved" && (
            <form onSubmit={(e) => prescribe(e, b._id)} className="mt-3 space-y-2">
              <select name="mistakeType" className={field}>
                {["state", "async", "database", "auth", "syntax", "other"].map((t) => <option key={t}>{t}</option>)}
              </select>
              <input name="mistake" placeholder="ভুল কী ছিল" required minLength={5} className={field} />
              <input name="cause" placeholder="কেন হলো" required minLength={5} className={field} />
              <input name="fix" placeholder="সমাধান" required minLength={5} className={field} />
              <input name="practice" placeholder="Practice task" required minLength={5} className={field} />
              <button className="rounded-lg bg-primary px-4 py-2 text-white">Prescription দাও</button>
            </form>
          )}
        </div>
      ))}
    </div>
  );
}