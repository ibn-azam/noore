
import { ArrowRight, Sparkles } from "@gravity-ui/icons";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";


export default function Hero() {
  return (
    <section className="relative scroll-mt-20 overflow-hidden bg-background">
      {/* Decorative background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#B08D57]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#D8C3A5]/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B08D57]/50 to-transparent" />

      <div className="container-custom relative">
        <div className="grid items-center gap-12 py-12 sm:py-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-16 xl:gap-20">
          <div className="relative z-10 mx-auto w-full max-w-xl lg:mx-0">
            <Reveal delay={0.05}>
            <div className="mb-5 flex items-center gap-3 sm:mb-7">
              <span className="inline-flex items-center gap-3 rounded-full border border-[#B08D57]/30 bg-white/70 py-2 pl-3 pr-4 shadow-sm backdrop-blur">
                <span className="h-px w-8 bg-accent sm:w-10" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent sm:text-xs sm:tracking-[0.3em]">
                  The Art of Fragrance
                </span>
              </span>
            </div>
            </Reveal>

            <Reveal delay={0.12} y={28}>
            <h1 className="font-heading text-[clamp(3.25rem,10vw,5rem)] leading-[0.98] tracking-tight text-primary sm:text-6xl sm:leading-[1.02] md:text-7xl lg:text-[clamp(4rem,5.5vw,5.75rem)] xl:text-8xl">
              A Scent That
              <br />
              <span className="font-normal italic text-accent">
                Defines You.
              </span>
            </h1>
            </Reveal>

            <Reveal delay={0.2}>
            <p className="mt-5 max-w-md text-sm leading-7 text-secondary sm:mt-7 sm:text-base sm:leading-8">
              Discover the beauty of exceptional fragrances.
              Find a scent that reflects your personality,
              creates memories, and leaves a lasting impression.
            </p>
            </Reveal>

            <Reveal delay={0.28} className="w-full sm:w-auto">
            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/collection"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#25221F] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30 sm:w-auto"
              >
                Explore Collection
                <ArrowRight
                  width={17}
                  height={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link href="/about" className="inline-flex w-full items-center justify-center rounded-full border border-[#25221F]/25 bg-white/60 px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-primary backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white sm:w-auto">
                Discover Noore
              </Link>
            </div>
            </Reveal>

            <Reveal delay={0.38}>
            <div className="mt-10 flex items-center gap-3 rounded-2xl border border-border/80 bg-white/70 p-4 shadow-sm backdrop-blur sm:mt-14 sm:gap-4 sm:p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-md shadow-[#B08D57]/30 sm:h-11 sm:w-11">
                <Sparkles width={19} height={19} className="text-white" />
              </div>

              <div>
                <p className="font-heading text-lg font-semibold text-primary sm:text-xl">
                  Find Your Signature
                </p>
                <p className="mt-1 text-xs text-secondary">
                  Every fragrance tells a story.
                </p>
              </div>
            </div>
            </Reveal>
          </div>

          <div className="relative mx-auto w-full max-w-[540px] px-2 pb-5 sm:px-5 sm:pb-7 lg:px-0 lg:pb-0">
            <div className="absolute -right-2 top-4 h-32 w-32 rounded-full bg-[#E9DDCA]/60 blur-3xl sm:-right-3 sm:-top-5 sm:h-40 sm:w-40" />
            <div className="absolute -bottom-2 -left-2 h-36 w-36 rounded-full bg-[#D8C3A5]/30 blur-3xl sm:-bottom-5 sm:-left-5 sm:h-48 sm:w-48" />
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-[34%] rounded-t-[48%] border border-[#B08D57]/40" />

            <Reveal delay={0.25} y={32}>
            <div className="group relative aspect-[0.92] overflow-hidden rounded-b-[34%] rounded-t-[48%] bg-[#E9E0D3] shadow-2xl shadow-[#B08D57]/25 ring-1 ring-black/5 sm:aspect-[4/5]">
              <Image
                src="/dior.jpeg"
                alt="Elegant Noore perfume bottle"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>
            </Reveal>

            <Reveal delay={0.55} className="absolute bottom-0 left-4 right-4 rounded-2xl border border-[#B08D57]/25 bg-white/95 p-4 shadow-2xl shadow-[#25221F]/15 backdrop-blur sm:bottom-5 sm:left-0 sm:right-auto sm:p-5 lg:-left-8">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-accent sm:text-[10px] sm:tracking-[0.25em]">
                Discover Noore
              </p>
              <p className="mt-1 font-heading text-xl font-semibold text-primary sm:mt-2 sm:text-2xl">
                Your Signature Scent
              </p>
              <p className="mt-1 text-xs text-secondary">
                Elegance in every drop.
              </p>
              <span aria-hidden="true" className="mt-3 block h-px w-12 bg-gradient-to-r from-[#B08D57] to-transparent" />
            </Reveal>

            <div className="absolute right-0 top-1/4 hidden [writing-mode:vertical-rl] lg:block">
              <span className="text-xs uppercase tracking-[0.35em] text-secondary">
                NOORE — FRAGRANCE COLLECTION
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
