"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#F8F5EF_0%,#FFFFFF_100%)] px-4 py-16">
      {/* Loader-style keyframes colocated so animations run before hydration */}
      <style>{`
        @keyframes error-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes error-pop {
          0% { opacity: 0; transform: scale(0.6); }
          70% { transform: scale(1.06); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes error-pulse-ring {
          from { transform: scale(1); opacity: 0.5; }
          to { transform: scale(1.4); opacity: 0; }
        }
        .error-enter { animation: error-fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .error-pop { animation: error-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.15s both; }
        .error-pulse-ring { animation: error-pulse-ring 2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .error-enter, .error-pop, .error-pulse-ring { animation: none; }
        }
      `}</style>

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#B08D57]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#D8C3A5]/25 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 select-none font-[var(--font-heading)] text-[10rem] font-semibold italic leading-none text-[#B08D57]/5 md:text-[14rem]"
      >
        Noore
      </span>

      <div className="error-enter relative w-full max-w-xl overflow-hidden rounded-[24px] border border-[#E8E1D6] bg-white px-6 py-12 text-center shadow-[0_30px_70px_rgba(37,34,31,0.10)] ring-1 ring-[#E8E1D6]/60 md:px-12">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-red-400 to-transparent"
        />

        <div className="error-pop relative mx-auto flex size-20 items-center justify-center rounded-full border border-red-100 bg-red-50 text-red-500 shadow-lg shadow-red-500/10">
          <span
            aria-hidden="true"
            className="error-pulse-ring absolute inset-0 rounded-full border border-red-300/60"
          />
          <AlertTriangle size={34} />
        </div>

        <p className="mt-8 inline-flex items-center rounded-full border border-[#B08D57]/30 bg-[#F8F5EF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B08D57]">
          Something went wrong
        </p>

        <h1 className="mt-5 font-heading text-4xl font-medium text-[#25221F] md:text-5xl">
          Unexpected Error
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#77716A]">
          We&apos;re sorry, but something unexpected happened. Please try again
          or return to the homepage.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => reset()}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#25221F] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
          >
            <RefreshCw
              size={16}
              className="transition-transform duration-500 group-hover:rotate-180"
            />
            Try Again
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25221F]/20 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white"
          >
            <Home size={16} />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
