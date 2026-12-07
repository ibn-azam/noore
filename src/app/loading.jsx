import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main
      role="status"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#F8F5EF_0%,#FFFFFF_100%)] px-4 py-16 "
    >
      {/* Loader keyframes colocated so animations run from first paint, before hydration */}
      <style>{`
        @keyframes loading-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes loading-pulse-ring {
          from { transform: scale(1); opacity: 0.6; }
          to { transform: scale(1.45); opacity: 0; }
        }
        @keyframes loading-shimmer {
          from { transform: translateX(-120%); }
          to { transform: translateX(320%); }
        }
        @keyframes loading-dot {
          0%, 100% { transform: translateY(0); opacity: 0.45; }
          30% { transform: translateY(-6px); opacity: 1; }
        }
        @keyframes loading-spin {
          to { transform: rotate(360deg); }
        }
        .loading-enter { animation: loading-fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .loading-pulse-ring { animation: loading-pulse-ring 1.8s ease-out infinite; }
        .loading-shimmer { animation: loading-shimmer 1.4s ease-in-out infinite; }
        .loading-dot { animation: loading-dot 1.1s ease-in-out infinite; }
        .loading-icon { animation: loading-spin 1s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .loading-enter, .loading-pulse-ring, .loading-shimmer, .loading-dot, .loading-icon { animation: none; }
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

      <div className="loading-enter relative text-center">
        <div className="relative mx-auto flex size-20 items-center justify-center rounded-full border border-[#E8E1D6] bg-white shadow-xl shadow-[#B08D57]/15">
          <span
            aria-hidden="true"
            className="loading-pulse-ring absolute inset-0 rounded-full border border-[#B08D57]/50"
          />
          <LoaderCircle size={30} className="loading-icon text-[#B08D57]" />
        </div>

        <h2 className="mt-6 font-heading text-3xl font-medium text-[#25221F] md:text-4xl">
          Loading Noore
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#77716A]">
          Preparing your experience...
        </p>

        {/* Progress shimmer */}
        <div
          aria-hidden="true"
          className="mx-auto mt-7 h-1.5 w-52 overflow-hidden rounded-full bg-[#E8E1D6]"
        >
          <div className="loading-shimmer h-full w-1/3 rounded-full bg-gradient-to-r from-[#B08D57] to-[#D8C3A5]" />
        </div>

        {/* Bouncing dots */}
        <div
          aria-hidden="true"
          className="mt-5 flex items-center justify-center gap-2"
        >
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              className="loading-dot size-2 rounded-full bg-[#B08D57]"
              style={{ animationDelay: `${index * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
