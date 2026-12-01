import type { Metadata } from "next";
import PaymentClient from "./payment-client";

export const metadata: Metadata = {
  title: "Booking Payment | Hotel Kohinoor",
  description:
    "Complete your Hotel Kohinoor booking payment and view your reservation details for your stay in Bhabua.",
};

export default function PaymentPage() {
  return <PaymentClient />;
}
