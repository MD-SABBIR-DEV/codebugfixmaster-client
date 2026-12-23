"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import ServiceCard from "@/components/ui/ServiceCard";

const field = "rounded-lg border border-gray-500/40 bg-card p-3";

export default function Services() {
  const [query, setQuery] = useState({ search: "", category: "", sort: "newest", page: 1 });
  const [result, setResult] = useState({});
  const key = new URLSearchParams(query).toString();
  const loading = result.key !== key;

  useEffect(() => {
    let ignore = false;
    api(`/services?${key}`)
      .then((data) => !ignore && setResult({ key, data }))
      .catch((err) => !ignore && setResult({ key, error: err.message }));
    return () => { ignore = true; };
  }, [key]);

  const change = (patch) => setQuery({ ...query, page: 1, ...patch });

  function search(e) {
    e.preventDefault();
    change({ search: new FormData(e.currentTarget).get("search") });
  }

  return (
    <main className="mx-auto max-w-5xl p-4">
      <div className="flex flex-wrap gap-3">
        <form onSubmit={search} className="flex flex-1 gap-2">
          <input name="search" placeholder="Search..." className={`${field} flex-1`} />
          <button className="rounded-lg bg-primary px-4 text-white">Search</button>
        </form>
        <select value={query.category} onChange={(e) => change({ category: e.target.value })} className={field}>
          <option value="">All categories</option>
          {["react", "node", "database", "auth", "other"].map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={query.sort} onChange={(e) => change({ sort: e.target.value })} className={field}>
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      {loading ? (
        <p className="mt-10 animate-pulse text-center">Loading...</p>
      ) : result.error ? (
        <p className="mt-10 text-center text-red-500">{result.error}</p>
      ) : result.data.items.length === 0 ? (
        <p className="mt-10 text-center opacity-70">কিছু পাওয়া যায়নি। অন্য কিছু search করে দেখো।</p>
      ) : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {result.data.items.map((s) => <ServiceCard key={s._id} service={s} />)}
          </div>
          <div className="mt-8 flex justify-center gap-4">
            <button disabled={query.page <= 1} onClick={() => change({ page: query.page - 1 })} className="disabled:opacity-30">Prev</button>
            <span>{query.page} / {result.data.pages}</span>
            <button disabled={query.page >= result.data.pages} onClick={() => change({ page: query.page + 1 })} className="disabled:opacity-30">Next</button>
          </div>
        </>
      )}
    </main>
  );
}