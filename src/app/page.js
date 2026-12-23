import Link from "next/link";

const steps = ["সমস্যা লেখো", "slot বাছো", "prescription নাও"];

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 text-center">
      <h1 className="text-4xl font-bold">Bug-এ আটকে আছো?</h1>
      <p className="mt-4 opacity-70">
        Mentor-এর সাথে session নাও, আর জানো তুমি কোন ভুল বারবার করছ।
      </p>
      <Link
        href="/services"
        className="mt-8 inline-block rounded-lg bg-primary px-6 py-3 text-white"
      >
        Find a mentor
      </Link>
      <div className="mt-16 grid gap-4 sm:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step} className="rounded-2xl bg-card p-6">
            <p className="text-2xl font-bold text-mint">{i + 1}</p>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
