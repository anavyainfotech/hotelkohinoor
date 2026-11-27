import type { Metadata } from "next";
import PaymentClient from "./payment-client";

export const metadata: Metadata = {
  title: "Payment & Booking Confirmation | Hotel Kohinoor",
};

export default function PaymentPage() {
  return <PaymentClient />;
}
