import Link from "next/link";

export default function ServiceCard({ service }) {
  return (
    <Link
      href={`/services/${service._id}`}
      className="block rounded-2xl bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg"
    >
      <span className="text-sm text-mint">{service.category}</span>
      <h3 className="mt-1 text-lg font-semibold">{service.title}</h3>
      <p className="mt-2 line-clamp-2 opacity-70">{service.description}</p>
      <div className="mt-4 flex justify-between">
        <span>{service.mentor?.name}</span>
        <strong>৳{service.price}</strong>
      </div>
    </Link>
  );
}
