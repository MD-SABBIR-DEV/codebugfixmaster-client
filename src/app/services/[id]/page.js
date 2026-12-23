"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import BookingForm from "@/components/booking/BookingForm";

export default function ServiceDetails() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/services/${id}`)
      .then(setService)
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="p-10 text-center text-red-500">{error}</p>;
  if (!service)
    return <p className="p-10 text-center animate-pulse">Loading...</p>;

  return (
    <main className="mx-auto grid max-w-4xl gap-6 p-4 md:grid-cols-2">
      <section>
        <span className="text-mint">{service.category}</span>
        <h1 className="text-3xl font-bold">{service.title}</h1>
        <p className="mt-3 opacity-70">{service.description}</p>
        <p className="mt-4">Mentor: {service.mentor?.name}</p>
        <p className="text-2xl font-bold">৳{service.price}</p>
      </section>
      <BookingForm serviceId={service._id} />
    </main>
  );
}
