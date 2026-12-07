import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#F8F5EF_0%,#FFFFFF_100%)] px-4 py-16">
      {/* Loader-style keyframes colocated so animations run before hydration */}
      <style>{`
        @keyframes notfound-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes notfound-pop {
          0% { opacity: 0; transform: scale(0.6); }
          70% { transform: scale(1.06); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes notfound-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .notfound-enter { animation: notfound-fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .notfound-pop { animation: notfound-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both; }
        .notfound-float { animation: notfound-float 3.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .notfound-enter, .notfound-pop, .notfound-float { animation: none; }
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B08D57]/50 to-transparent"
      />

      <div className="notfound-enter relative w-full max-w-xl overflow-hidden rounded-[24px] border border-[#E8E1D6] bg-white px-6 py-12 text-center shadow-[0_30px_70px_rgba(37,34,31,0.10)] ring-1 ring-[#E8E1D6]/60 md:px-12">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent"
        />

        <div className="notfound-pop mx-auto w-fit">
          <div className="notfound-float flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30">
            <SearchX size={36} strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="mt-6 bg-gradient-to-b from-[#B08D57] to-[#8D7045] bg-clip-text font-heading text-8xl font-semibold leading-none text-transparent md:text-9xl">
          404
        </h1>

        <h2 className="mt-4 font-heading text-4xl font-medium text-[#25221F] md:text-5xl">
          Page Not Found
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#77716A]">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved. Let&apos;s get you back to Noore.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25221F] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
          >
            <ArrowLeft size={16} />
            Back to Homepage
          </Link>

          <Link
            href="/collection"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25221F]/20 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </main>
  );
}
