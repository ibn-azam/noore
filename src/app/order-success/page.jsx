
"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { ArrowUpRight } from "@gravity-ui/icons";
import { motion, useReducedMotion } from "motion/react";
import MotionProvider from "@/components/motion/MotionProvider";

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
    <MotionProvider>
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#F8F5EF_0%,#FFFFFF_100%)] px-5 py-16 font-[var(--font-heading)] text-lg italic text-[#77716A]">
          Loading...
        </main>
      }
    >
      <OrderSuccessContent />
    </Suspense>
    </MotionProvider>
  );
}

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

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
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#F8F5EF_0%,#FFFFFF_100%)] px-5 py-20 md:py-24">
      {/* Decorative Background */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#B08D57]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#D8C3A5]/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B08D57]/50 to-transparent" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-6 top-10 select-none font-[var(--font-heading)] text-[10rem] font-semibold italic leading-none text-[#B08D57]/5 md:text-[14rem]">
        Noore
      </span>

      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24, scale: shouldReduceMotion ? 1 : 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-xl overflow-hidden rounded-[24px] border border-[#E8E1D6] bg-white px-6 py-12 text-center shadow-[0_30px_70px_rgba(37,34,31,0.10)] ring-1 ring-[#E8E1D6]/60 md:px-12"
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent" />

        {/* Success Icon */}
        <motion.div
          initial={{ scale: shouldReduceMotion ? 1 : 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
          className="relative mx-auto flex size-20 items-center justify-center rounded-full border border-[#B08D57]/40 bg-gradient-to-br from-[#B08D57] to-[#8D7045] shadow-lg shadow-[#B08D57]/30"
        >
          {!shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#B08D57]/50"
              animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            />
          )}
          <motion.span
            initial={{ scale: shouldReduceMotion ? 1 : 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 16, delay: 0.3 }}
            className="flex items-center justify-center"
          >
            <Check size={34} strokeWidth={1.5} className="text-white" />
          </motion.span>
        </motion.div>

        {/* Heading */}
        <p className="mt-8 inline-flex items-center rounded-full border border-[#B08D57]/30 bg-[#F8F5EF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B08D57]">
          NOORE COLLECTION
        </p>

        <h1 className="mt-5 font-[var(--font-heading)] text-4xl font-medium text-[#25221F] md:text-5xl">
          Thank You!
        </h1>

        <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-[#77716A]">
          Your order has been placed successfully. We appreciate your trust
          in Noore and look forward to delivering your signature fragrance.
        </p>

        {/* Order Details */}
        <div className="mt-10 rounded-2xl border border-[#E8E1D6] bg-[#F8F5EF]/70 px-5 py-6 text-left shadow-inner">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77716A]">
              ORDER NUMBER
            </span>

            <span className="break-all text-right text-sm font-semibold text-[#25221F]">
              {orderNumber || "Not available"}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#E8E1D6] pt-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77716A]">
              ORDER TOTAL
            </span>

            <span className="font-[var(--font-heading)] text-3xl font-semibold text-[#B08D57]">
              {formatPrice(total || 0)}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#E8E1D6] pt-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77716A]">
              PAYMENT METHOD
            </span>

            <span className="text-sm font-medium text-[#25221F]">
              Cash on Delivery
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#E8E1D6] pt-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77716A]">
              ORDER STATUS
            </span>

            <span className="inline-flex items-center rounded-full border border-[#B08D57]/30 bg-[#B08D57]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#8D7045]">
              Pending
            </span>
          </div>
        </div>

        {/* WhatsApp Confirmation */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#25221F] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
        >
          CONFIRM VIA WHATSAPP
          <ArrowUpRight
            width={16}
            height={16}
            className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>

        {/* Continue Shopping */}
        <Link
          href="/collection"
          className="mt-3 flex w-full items-center justify-center rounded-full border border-[#25221F]/20 bg-white px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white"
        >
          CONTINUE SHOPPING
        </Link>

        <span aria-hidden="true" className="mx-auto mt-10 block h-px w-16 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent" />
        <p className="mt-5 font-[var(--font-heading)] text-lg italic text-[#B08D57]">
          Discover Your Signature Scent.
        </p>
      </motion.div>
    </main>
  );
}
