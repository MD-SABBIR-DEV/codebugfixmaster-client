"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import Shell from "./Shell";
import BarList from "./BarList";
import StatusBadge from "./StatusBadge";

function Overview() {
  const { data, error } = useApi("/stats");
  if (error) return <p className="text-red-500">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <BarList title="আমার booking" items={data.bookings} />
      <BarList title="কোন ভুল বেশি করছি" items={data.mistakes} />
    </div>
  );
}

function Bookings() {
  const { data, error, reload } = useApi("/bookings/mine");
  const [message, setMessage] = useState("");

  async function act(fn) {
    setMessage("");
    try {
      await fn();
    } catch (err) {
      setMessage(err.message);
    }
  }
  const pay = (id) =>
    act(async () => {
      const { url } = await api(`/payments/init/${id}`, { method: "POST" });
      window.location.assign(url);
    });
  const cancel = (id) =>
    act(async () => {
      await api(`/bookings/${id}/cancel`, { method: "PATCH" });
      reload();
    });
  const remove = (id) =>
    act(async () => {
      if (!window.confirm("Delete করবে?")) return;
      await api(`/bookings/${id}`, { method: "DELETE" });
      reload();
    });
  const edit = (e, id) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    act(async () => {
      await api(`/bookings/${id}`, { method: "PATCH", body });
      reload();
    });
  };

  if (error) return <p className="text-red-500">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  if (!data.length)
    return <p>এখনো কোনো booking নেই। Services থেকে একটা করো।</p>;

  return (
    <div className="space-y-3">
      {message && <p className="text-red-500">{message}</p>}
      {data.map((b) => (
        <div key={b._id} className="rounded-2xl bg-card p-5">
          <div className="flex justify-between gap-2">
            <strong>{b.service?.title || "Removed service"}</strong>
            <StatusBadge status={b.status} />
          </div>
          <p className="opacity-70">
            {b.date}, {b.slot} · {b.mentor?.name} · ৳{b.price}
          </p>
          {["pending", "paid"].includes(b.status) && (
            <details className="mt-2">
              <summary className="cursor-pointer text-mint">
                সমস্যা edit করো
              </summary>
              <form onSubmit={(e) => edit(e, b._id)} className="mt-2 space-y-2">
                <input
                  name="problem"
                  defaultValue={b.problem}
                  required
                  minLength={10}
                  className="w-full rounded-lg border border-gray-500/40 p-2"
                />
                <input
                  name="tried"
                  defaultValue={b.tried}
                  required
                  minLength={10}
                  className="w-full rounded-lg border border-gray-500/40 p-2"
                />
                <button className="rounded-lg bg-primary px-4 py-2 text-white">
                  Save
                </button>
              </form>
            </details>
          )}
          {b.status === "cancelled" && (
            <button onClick={() => remove(b._id)} className="mt-3 text-red-500">
              Delete
            </button>
          )}
          {b.status === "pending" && (
            <div className="mt-3 flex gap-3">
              <button
                onClick={() => pay(b._id)}
                className="rounded-lg bg-primary px-4 py-2 text-white"
              >
                Pay now
              </button>
              <button onClick={() => cancel(b._id)} className="text-red-500">
                Cancel
              </button>
            </div>
          )}
          {b.status === "completed" && (
            <div className="mt-3 rounded-xl border border-mint p-4">
              <p className="font-semibold text-mint">
                Prescription ({b.prescription.mistakeType})
              </p>
              <p>ভুল: {b.prescription.mistake}</p>
              <p>কারণ: {b.prescription.cause}</p>
              <p>সমাধান: {b.prescription.fix}</p>
              <p>Practice: {b.prescription.practice}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function Payments() {
  const { data, error } = useApi("/payments/mine");
  if (error) return <p className="text-red-500">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  if (!data.length) return <p>কোনো payment নেই।</p>;
  return data.map((p) => (
    <div
      key={p._id}
      className="mb-2 flex flex-wrap justify-between gap-2 rounded-xl bg-card p-4"
    >
      <span>{p.tranId}</span>
      <span>৳{p.amount}</span>
      <StatusBadge status={p.status} />
    </div>
  ));
}

export default function StudentDashboard() {
  return (
    <Shell
      tabs={{
        Overview: <Overview />,
        Bookings: <Bookings />,
        Payments: <Payments />,
      }}
    />
  );
}
