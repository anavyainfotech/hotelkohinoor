"use client";

import { useRef, useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";

const fieldClass = "mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900";

export function BanquetEnquiryForm() {
  const submitting = useRef(false);
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setPending(true);
    setError("");
    const fields = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          phone: fields.get("phone"),
          subject: "Rooftop banquet enquiry",
          message: [
            `Event type: ${fields.get("type")}`,
            `Event date: ${fields.get("date")}`,
            `Guest count: ${fields.get("guests")}`,
            `Guest rooms: ${fields.get("rooms")}`,
          ].join("\n"),
        }),
      });
      if (!response.ok) throw new Error("Enquiry failed");
      setSuccess(true);
      trackEvent("banquet_enquiry");
    } catch {
      setError("We couldn't save your enquiry. Please try again or call the hotel.");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  if (success) return <p role="status" className="text-sm text-emerald-800">Your enquiry was recorded. The hotel will contact you to discuss availability and arrangements.</p>;

  return (
    <form onSubmit={submit} className="grid gap-4 text-sm sm:grid-cols-2">
      <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} className={fieldClass} /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={24} className={fieldClass} /></label>
      <label>Event date<input name="date" type="date" required className={fieldClass} /></label>
      <label>Expected guests<input name="guests" type="number" min={1} required className={fieldClass} /></label>
      <label>Event type<select name="type" required defaultValue="" className={fieldClass}>
        <option value="" disabled>Select event type</option>
        <option>Wedding</option><option>Reception</option><option>Engagement</option><option>Family celebration</option><option>Other</option>
      </select></label>
      <label>Guest rooms<select name="rooms" className={fieldClass}>
        <option>Unsure</option><option>Required</option><option>Not required</option>
      </select></label>
      {error && <p role="alert" className="text-red-700 sm:col-span-2">{error}</p>}
      <button disabled={pending} className="min-h-11 rounded-lg bg-black px-4 py-2 text-white disabled:opacity-60 sm:col-span-2">
        {pending ? "Sending enquiry…" : "Send Event Enquiry"}
      </button>
    </form>
  );
}
