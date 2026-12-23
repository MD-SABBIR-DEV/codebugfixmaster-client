"use client";
import { useApi } from "@/lib/useApi";
import Shell from "./Shell";
import BarList from "./BarList";
import MentorSessions from "./MentorSessions";
import MentorServices from "./MentorServices";

function Overview() {
  const { data, error } = useApi("/stats");
  if (error) return <p className="text-red-500">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  return <BarList title="আমার session" items={data.bookings} />;
}

export default function MentorDashboard() {
  return <Shell tabs={{ Overview: <Overview />, Sessions: <MentorSessions />, "My Services": <MentorServices /> }} />;
}