import Link from "next/link";

export default function Page() {
  return (
    <main className="p-16 text-center">
      <h1 className="text-2xl font-bold">Payment হয়নি ❌</h1>
      <Link href="/dashboard/student" className="mt-6 inline-block text-mint">Dashboard-এ যাও</Link>
    </main>
  );
}
