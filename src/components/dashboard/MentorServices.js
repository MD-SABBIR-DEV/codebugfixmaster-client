"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";

const field = "w-full rounded-lg border border-gray-500/40 bg-card p-3";

export default function MentorServices() {
  const { data, error, reload } = useApi("/services/mine");
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  async function save(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    body.price = Number(body.price);
    setMessage("");
    try {
      await api(editing ? `/services/${editing._id}` : "/services", {
        method: editing ? "PATCH" : "POST",
        body,
      });
      setEditing(null);
      form.reset();
      reload();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete করবে?")) return;
    try {
      await api(`/services/${id}`, { method: "DELETE" });
      reload();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <form
        key={editing?._id || "new"}
        onSubmit={save}
        className="h-fit space-y-2 rounded-2xl bg-card p-5"
      >
        <h2 className="font-semibold">
          {editing ? "Edit service" : "New service"}
        </h2>
        <input
          name="title"
          defaultValue={editing?.title}
          placeholder="Title"
          required
          minLength={5}
          className={field}
        />
        <textarea
          name="description"
          defaultValue={editing?.description}
          placeholder="Description (২০+ অক্ষর)"
          required
          minLength={20}
          className={field}
        />
        <select
          name="category"
          defaultValue={editing?.category}
          className={field}
        >
          {["react", "node", "database", "auth", "other"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          name="price"
          type="number"
          min={10}
          defaultValue={editing?.price}
          placeholder="Price (৳)"
          required
          className={field}
        />
        <button className="rounded-lg bg-primary px-4 py-2 text-white">
          Save
        </button>
        {editing && (
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="ml-3"
          >
            Cancel
          </button>
        )}
        {message && <p className="text-red-500">{message}</p>}
      </form>

      <div className="space-y-3">
        {error && <p className="text-red-500">{error}</p>}
        {!data && !error && <p className="animate-pulse">Loading...</p>}
        {data?.length === 0 && <p>প্রথম service যোগ করো।</p>}
        {data?.map((s) => (
          <div key={s._id} className="rounded-2xl bg-card p-4">
            <strong>{s.title}</strong>
            <p className="opacity-70">
              {s.category} · ৳{s.price}
            </p>
            <button onClick={() => setEditing(s)} className="mr-4 text-mint">
              Edit
            </button>
            <button onClick={() => remove(s._id)} className="text-red-500">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
