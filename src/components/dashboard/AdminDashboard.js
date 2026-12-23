"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useAuth } from "@/context/AuthContext";
import Shell from "./Shell";
import BarList from "./BarList";
import StatusBadge from "./StatusBadge";

function Overview() {
  const { data, error } = useApi("/stats");
  if (error) return <p className="text-red-500">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl bg-card p-5 md:col-span-2">
        <p className="opacity-70">Total revenue</p>
        <p className="text-3xl font-bold text-mint">৳{data.revenue}</p>
      </div>
      <BarList title="Users" items={data.users} />
      <BarList title="Bookings" items={data.bookings} />
    </div>
  );
}

function Users() {
  const { user: me } = useAuth();
  const { data, error, reload } = useApi("/admin/users");
  const [message, setMessage] = useState("");

  async function update(path, body) {
    setMessage("");
    try {
      await api(`/admin/users/${path}`, { method: "PATCH", body });
      reload();
    } catch (err) {
      setMessage(err.message);
    }
  }

  if (error) return <p className="text-red-500">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;

  return (
    <div className="space-y-2">
      {message && <p className="text-red-500">{message}</p>}
      {data.map((u) => (
        <div
          key={u._id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-card p-4"
        >
          <div>
            <p className="font-semibold">{u.name}</p>
            <p className="break-all opacity-70">{u.email}</p>
          </div>
          {u._id === me.id ? (
            <span>তুমি (admin)</span>
          ) : (
            <div className="flex gap-3">
              <select
                value={u.role}
                onChange={(e) =>
                  update(`${u._id}/role`, { role: e.target.value })
                }
                className="rounded-lg border border-gray-500/40 bg-card p-2"
              >
                <option>student</option>
                <option>mentor</option>
                <option>admin</option>
              </select>
              <button
                onClick={() =>
                  update(`${u._id}/block`, { isBlocked: !u.isBlocked })
                }
                className={u.isBlocked ? "text-mint" : "text-red-500"}
              >
                {u.isBlocked ? "Unblock" : "Block"}
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function Payments() {
  const { data, error } = useApi("/admin/payments");
  if (error) return <p className="text-red-500">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  if (!data.length) return <p>কোনো payment নেই।</p>;
  return data.map((p) => (
    <div
      key={p._id}
      className="mb-2 flex flex-wrap justify-between gap-2 rounded-xl bg-card p-4"
    >
      <span>{p.student?.name}</span>
      <span>{p.tranId}</span>
      <span>৳{p.amount}</span>
      <StatusBadge status={p.status} />
    </div>
  ));
}

export default function AdminDashboard() {
  return (
    <Shell
      tabs={{
        Overview: <Overview />,
        Users: <Users />,
        Payments: <Payments />,
      }}
    />
  );
}
