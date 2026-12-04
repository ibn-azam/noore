"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";

const WHATSAPP_NUMBER = "8801753071140";

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

const formatPrice = (price) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(num(price));

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#F8F5EF] px-5 py-16 text-sm text-[#77716A]">
          Loading...
        </main>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}

function OrderSuccessContent() {
  const searchParams = useSearchParams();

  const orderNumber = searchParams.get("orderNumber");
  const total = searchParams.get("total");

  const whatsappMessage = `Hello Noore! I have successfully placed my order.

Order Number: ${orderNumber || "Not available"}
Total: ${formatPrice(total || 0)}
Payment Method: Cash on Delivery

Please confirm my order. Thank you!`;

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F5EF] px-5 py-16">
      <div className="w-full max-w-xl border border-[#E8E1D6] bg-white px-6 py-12 text-center shadow-sm md:px-12">
        {/* Success Icon */}
        <div className="mx-auto flex size-20 items-center justify-center rounded-full border border-[#B08D57] bg-[#F8F5EF]">
          <Check size={34} strokeWidth={1.5} className="text-[#B08D57]" />
        </div>

        {/* Heading */}
        <p className="mt-8 text-xs tracking-[0.35em] text-[#B08D57]">
          NOORE COLLECTION
        </p>

        <h1 className="mt-4 font-serif text-4xl font-medium text-[#25221F] md:text-5xl">
          Thank You!
        </h1>

        <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-[#77716A]">
          Your order has been placed successfully. We appreciate your trust
          in Noore and look forward to delivering your signature fragrance.
        </p>

        {/* Order Details */}
        <div className="mt-10 border-y border-[#E8E1D6] py-7 text-left">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs tracking-wide text-[#77716A]">
              ORDER NUMBER
            </span>

            <span className="break-all text-right text-sm font-medium text-[#25221F]">
              {orderNumber || "Not available"}
            </span>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-xs tracking-wide text-[#77716A]">
              ORDER TOTAL
            </span>

            <span className="font-serif text-2xl text-[#B08D57]">
              {formatPrice(total || 0)}
            </span>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-xs tracking-wide text-[#77716A]">
              PAYMENT METHOD
            </span>

            <span className="text-sm text-[#25221F]">
              Cash on Delivery
            </span>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-xs tracking-wide text-[#77716A]">
              ORDER STATUS
            </span>

            <span className="text-sm font-medium text-[#B08D57]">
              Pending
            </span>
          </div>
        </div>

        {/* WhatsApp Confirmation */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex w-full items-center justify-center gap-3 bg-[#25221F] px-6 py-4 text-xs tracking-[0.15em] text-white transition hover:bg-[#B08D57]"
        >
          CONFIRM VIA WHATSAPP
        </a>

        {/* Continue Shopping */}
        <Link
          href="/collection"
          className="mt-5 inline-block text-xs tracking-[0.15em] text-[#77716A] underline underline-offset-4 transition hover:text-[#B08D57]"
        >
          CONTINUE SHOPPING
        </Link>

        <p className="mt-10 font-serif text-lg italic text-[#B08D57]">
          Discover Your Signature Scent.
        </p>
      </div>
    </main>
  );
}
