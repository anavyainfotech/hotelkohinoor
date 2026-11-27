"use client";

import * as React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactClient() {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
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
          Contact Hotel Kohinoor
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
              <div className="p-6 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-neutral-900 text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-neutral-900">Hotel Address</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1 leading-relaxed">
                      Chainpur Road, Ward No. 4, Patel Chowk, Ghosi Mohalla, Bhabua, Kaimur District, Bihar – 821101
                    </p>
                    <span className="inline-block mt-2 text-xs text-amber-700 font-medium">
                      Landmark: Patel Chowk Circle (Near Maa Mundeshwari Road)
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-neutral-900 text-amber-400 flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-neutral-900">Direct Phone Numbers</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                      Front Desk (Landline):{" "}
                      <a href="tel:06189223608" className="font-medium text-neutral-900 hover:underline">
                        06189-223608
                      </a>
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-0.5">
                      Mobile / WhatsApp Support:{" "}
                      <a href="tel:+917739650099" className="font-medium text-neutral-900 hover:underline">
                        +91 77396 50099
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-neutral-900 text-amber-400 flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-neutral-900">Official Email</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                      contact@hotelkohinoorbhabua.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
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
            <div className="p-8 sm:p-10 rounded-sm bg-[#fcfbf9] border border-neutral-200/80">
              <h2 className="text-2xl font-medium text-neutral-900">Send an Inquiry or Booking Request</h2>
              <p className="text-xs sm:text-sm text-neutral-500 font-light mt-1 mb-6">
                Planning a group visit, wedding guest accommodation, or pilgrimage darshan in Bhabua? Drop us a note.
              </p>

              {submitted ? (
                <div className="p-6 rounded-sm bg-emerald-50 border border-emerald-200 text-emerald-800 text-center">
                  <CheckCircle2 size={36} className="mx-auto mb-2 text-emerald-600" />
                  <h4 className="text-base font-medium">Thank You!</h4>
                  <p className="text-xs sm:text-sm mt-1">
                    Your inquiry has been received. Our Bhabua front desk team will contact you shortly.
                  </p>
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
                      placeholder="name@example.com"
                      className="w-full px-4 py-2.5 rounded-sm border border-neutral-300 text-sm focus:outline-none focus:border-black bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-1">
                      Query Subject
                    </label>
                    <select className="w-full px-4 py-2.5 rounded-sm border border-neutral-300 text-sm focus:outline-none focus:border-black bg-white text-neutral-700">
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
                      placeholder="Tell us your expected check-in dates, number of rooms needed, or special requests..."
                      className="w-full p-4 rounded-sm border border-neutral-300 text-sm focus:outline-none focus:border-black bg-white resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3 rounded-full bg-black text-white hover:bg-neutral-800 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95"
                  >
                    <span>Submit Inquiry</span>
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
