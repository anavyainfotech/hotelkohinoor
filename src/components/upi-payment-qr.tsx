"use client";

import * as React from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { createUpiPaymentUri, HOTEL_UPI_ID } from "@/lib/upi-payment";
import { useHotelSettings } from "@/lib/use-hotel-settings";

interface UpiPaymentQrProps {
  amount: number;
  bookingNumber: string;
}

export function UpiPaymentQr({ amount, bookingNumber }: UpiPaymentQrProps) {
  const settings = useHotelSettings();
  const paymentUri = React.useMemo(
    () => createUpiPaymentUri(amount, bookingNumber, settings.upiId || HOTEL_UPI_ID),
    [amount, bookingNumber, settings.upiId]
  );
  const verificationMessage = `I have made a UPI payment for booking ${bookingNumber}.\nAmount: ₹${amount.toLocaleString("en-IN")}\nUPI transaction ID: \nPlease verify the payment.`;
  const [qrResult, setQrResult] = React.useState<{ uri: string; dataUrl: string } | null>(null);
  const [qrError, setQrError] = React.useState<string | null>(null);
  const qrDataUrl = qrResult?.uri === paymentUri ? qrResult.dataUrl : null;
  const hasQrError = qrError === paymentUri;

  React.useEffect(() => {
    let active = true;
    QRCode.toDataURL(paymentUri, { errorCorrectionLevel: "M", margin: 2, width: 240 })
      .then((dataUrl) => {
        if (active) setQrResult({ uri: paymentUri, dataUrl });
      })
      .catch((error: unknown) => {
        console.error("Could not generate UPI payment QR code", error);
        if (active) setQrError(paymentUri);
      });

    return () => {
      active = false;
    };
  }, [paymentUri]);

  return (
    <section className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-left">
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
        <div className="flex min-h-[240px] w-full max-w-[240px] shrink-0 items-center justify-center rounded-lg bg-white p-2 sm:w-[240px]">
          {qrDataUrl ? (
            <Image src={qrDataUrl} alt={`UPI payment QR for booking ${bookingNumber}`} width={240} height={240} unoptimized />
          ) : hasQrError ? (
            <p className="px-3 text-center text-xs text-red-700">QR code could not be generated. You can still open a UPI app below.</p>
          ) : (
            <p className="text-xs text-neutral-500" role="status">Preparing payment QR…</p>
          )}
        </div>
        <div className="min-w-0 text-xs text-neutral-700">
          <p className="font-semibold text-neutral-900">Pay ₹{amount.toLocaleString("en-IN")} by UPI</p>
          <p className="mt-1">UPI ID: <span className="font-medium">{settings.upiId}</span></p>
          <p className="mt-1">Booking reference: <span className="font-medium">{bookingNumber}</span></p>
          <a
            href={paymentUri}
            className="mt-3 inline-flex min-h-10 items-center justify-center rounded-lg bg-neutral-900 px-4 py-2 font-semibold text-white hover:bg-neutral-700"
          >
            Open UPI app
          </a>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-neutral-600">
        Payment is not verified automatically. Your booking will remain payment-pending until the hotel confirms receipt. Keep your UPI transaction reference. The WhatsApp button opens a draft; press Send to contact the hotel. It does not update payment status.
      </p>
      <a
        href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(verificationMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-10 items-center justify-center rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-100"
      >
        Notify hotel on WhatsApp
      </a>
    </section>
  );
}
