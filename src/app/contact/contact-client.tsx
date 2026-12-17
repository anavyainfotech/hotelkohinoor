"use client";

import * as React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useHotelSettings } from "@/lib/use-hotel-settings";

export default function ContactClient() {
  const settings = useHotelSettings();
  const [submitted, setSubmitted] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState("");
  const [whatsappUrl, setWhatsappUrl] = React.useState("");
  const [inquiry, setInquiry] = React.useState({
    name: "",
    phone: "",
    email: "",
    subject: "Room Availability & Rates",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    const message = [
      "Hotel Kohinoor enquiry",
      `Name: ${inquiry.name.trim()}`,
      `Phone: ${inquiry.phone.trim()}`,
      inquiry.email.trim() ? `Email: ${inquiry.email.trim()}` : "",
      `Subject: ${inquiry.subject}`,
      `Message: ${inquiry.message.trim()}`,
    ].filter(Boolean).join("\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
      const data = await response.json() as { error?: string };
      if (!response.ok) throw new Error(data.error || "Could not record your enquiry.");
      setWhatsappUrl(`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`);
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not record your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-poppins">
      <Navbar />

      {/* Header */}
      <section className="pt-10 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto border-b border-neutral-100">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400">
          Get in Touch
        </span>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-neutral-900 mt-2">
          Contact Hotel Kohinoor in Bhabua
        </h1>
        <p className="mt-3 text-base text-neutral-500 font-light max-w-2xl leading-relaxed">
          We are available 24/7 to assist you with room bookings, group queries, and temple pilgrimage guidance in Bhabua, Kaimur.
        </p>
      </section>

      {/* Contact Content Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] 2xl:max-w-8xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Direct Info & Location */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="pb-6 border-b border-neutral-200/70">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-neutral-900 text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-neutral-900">Hotel Address</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1 leading-relaxed">
                      {settings.address}
                    </p>
                    <span className="inline-block mt-2 text-xs text-amber-700 font-medium">
                      Landmark: Near Maa Mundeshwari Road
                    </span>
                  </div>
                </div>
              </div>

              <div className="pb-6 border-b border-neutral-200/70">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-neutral-900 text-amber-400 flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-neutral-900">Direct Phone Numbers</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                      Front Desk (Landline):{" "}
                      <a href={`tel:${settings.landline.replace(/[^\d+]/g, "")}`} className="font-medium text-neutral-900 hover:underline">
                        {settings.landline}
                      </a>
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-0.5">
                      Mobile / WhatsApp Support:{" "}
                      <a href="tel:9546490781" className="font-medium text-neutral-900 hover:underline">
                        +91 9546490781
                      </a>
                      {", "}
                      <a href="tel:+917739650099" className="font-medium text-neutral-900 hover:underline">
                        +91 77396 50099
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="pb-6 border-b border-neutral-200/70">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-neutral-900 text-amber-400 flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-neutral-900">Official Email</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                      {settings.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pb-6 border-b border-neutral-200/70">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-neutral-900 text-amber-400 flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-neutral-900">Front Desk Hours</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                      Open 24 Hours / 7 Days a Week (Late Night Check-in Supported)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Query Form */}
          <div className="lg:col-span-7">
            <div className="pt-2 lg:pl-6">
              <h2 className="text-2xl font-medium text-neutral-900">Send an Inquiry or Booking Request</h2>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-1 mb-6">
                Planning a group visit, wedding guest accommodation, or pilgrimage darshan in Bhabua? Drop us a note.
              </p>

              {submitted ? (
                <div className="p-6 rounded-sm bg-amber-50 border border-amber-200 text-neutral-800 text-center">
                  <Send size={30} className="mx-auto mb-2 text-amber-700" />
                  <h4 className="text-base font-medium">Your enquiry has been recorded</h4>
                  <p className="text-xs sm:text-sm mt-1">
                    The hotel can now see it in the admin panel. WhatsApp has a separate draft; press Send there if you also want to message the front desk.
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 mt-4 px-6 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#1fb95a]"
                  >
                    <span>Continue to WhatsApp</span>
                    <Send size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="block mx-auto mt-3 text-xs text-neutral-600 underline underline-offset-2"
                  >
                    Edit inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={inquiry.name}
                        onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                        placeholder="e.g. Anand Prakash"
                        className="w-full px-4 py-2.5 rounded-sm border border-neutral-300 text-sm focus:outline-none focus:border-black bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={inquiry.phone}
                        onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-sm border border-neutral-300 text-sm focus:outline-none focus:border-black bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={inquiry.email}
                      onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-4 py-2.5 rounded-sm border border-neutral-300 text-sm focus:outline-none focus:border-black bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                      Query Subject
                    </label>
                    <select
                      value={inquiry.subject}
                      onChange={(e) => setInquiry({ ...inquiry, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-sm border border-neutral-300 text-sm focus:outline-none focus:border-black bg-white text-neutral-700"
                    >
                      <option>Room Availability & Rates</option>
                      <option>Maa Mundeshwari Temple Pilgrim Package</option>
                      <option>Marriage / Group Stay Booking</option>
                      <option>Corporate / Business Travel</option>
                      <option>Other Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                      Your Message / Stay Dates *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={inquiry.message}
                      onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                      placeholder="Tell us your expected check-in dates, number of rooms needed, or special requests..."
                      className="w-full p-4 rounded-sm border border-neutral-300 text-sm focus:outline-none focus:border-black bg-white resize-none"
                    ></textarea>
                  </div>

                  {submitError && (
                    <p className="text-sm text-red-700" role="alert">{submitError}</p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 py-3 rounded-full bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95 disabled:opacity-50"
                  >
                    <span>{submitting ? "Recording enquiry..." : "Continue to WhatsApp"}</span>
                    <Send size={15} />
                  </button>
                  <p className="text-xs text-neutral-500">
                    WhatsApp opens with your message. You will need to press Send there.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 pb-16" aria-label="Hotel Kohinoor Location Map">
        <div className="overflow-hidden rounded-sm border border-neutral-200 bg-white shadow-sm">
          <iframe
            title="Hotel Kohinoor, Bhabua Location Map"
            src="https://maps.google.com/maps?q=Hotel%20Kohinoor%20Jai%20Prakash%20Chowk%20Bhabua%20Bihar%20821101&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="h-80 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
