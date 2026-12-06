
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "@gravity-ui/icons";

const About = () => {
  return (
    <section className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F8F5EF_100%)] py-20 md:py-28">
      {/* Decorative background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#B08D57]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#D8C3A5]/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B08D57]/50 to-transparent" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-6 top-10 select-none font-[var(--font-heading)] text-[10rem] font-semibold italic leading-none text-[#B08D57]/5 md:text-[14rem]">
        Noore
      </span>

      <div className="container-custom relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Image Side */}
          <div className="relative mx-auto w-full max-w-[540px] pb-5 sm:pb-6">
            <div aria-hidden="true" className="absolute inset-0 -translate-x-4 translate-y-4 rounded-b-xl rounded-t-full border border-[#B08D57]/40" />
            <div className="group relative aspect-[4/5] overflow-hidden rounded-b-xl rounded-t-full bg-[#EDE7DC] shadow-2xl shadow-[#B08D57]/25 ring-1 ring-black/5">
              <Image
              src="/dior2.jpeg"
                alt="Noore luxury perfume collection"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </div>

            {/* Floating Brand Label */}
            <div className="absolute bottom-0 right-2 flex max-w-[calc(100%-1rem)] items-center gap-3 rounded-2xl border border-[#B08D57]/25 bg-white/95 p-3 shadow-2xl shadow-[#25221F]/15 backdrop-blur sm:-right-4 sm:p-5 lg:-right-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-md shadow-[#B08D57]/30">
                <Sparkles width={21} height={21} className="text-white" />
              </div>

              <div>
                <p className="font-[var(--font-heading)] text-xl text-[#25221F]">
                  The Noore Touch
                </p>
                <p className="text-[10px] uppercase tracking-wider text-[#77716A]">
                  Elegance in every drop
                </p>
                <span aria-hidden="true" className="mt-2 block h-px w-12 bg-gradient-to-r from-[#B08D57] to-transparent" />
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="relative pt-8 lg:pt-0">
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex items-center gap-3 rounded-full border border-[#B08D57]/30 bg-white/80 py-2 pl-3 pr-4 shadow-sm backdrop-blur">
                <span className="h-px w-8 bg-[#B08D57]" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B08D57]">
                  The Story Behind Noore
                </span>
              </span>
            </div>

            <h2 className="font-[var(--font-heading)] text-4xl font-medium leading-tight text-[#25221F] sm:text-5xl md:text-6xl">
              More Than a
              <span className="block italic text-[#B08D57]">
                Beautiful Fragrance.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-8 text-[#77716A] md:text-base">
              <p className="border-l-2 border-[#B08D57] pl-4 text-base leading-9 text-[#57524C] md:text-lg md:leading-9">
                At Noore, we believe a fragrance is more than just a scent.
                It is an expression of personality, a reflection of elegance,
                and a memory that stays long after you leave.
              </p>

              <p>
                Our collection is thoughtfully selected for those who
                appreciate beautiful aromas, timeless sophistication, and
                the little details that make every moment special.
              </p>

              <p>
                Whether you are discovering your signature scent or choosing
                a meaningful gift, Noore invites you to experience fragrance
                in a more personal way.
              </p>
            </div>

            {/* Brand Values */}
            <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5">
              <div className="group rounded-2xl border border-[#E8E1D6] bg-white/80 p-5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#B08D57]/50 hover:shadow-[0_18px_40px_rgba(37,34,31,0.10)] sm:p-6">
                <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded-full bg-gradient-to-r from-[#B08D57] to-[#D8C3A5] transition-all duration-500 group-hover:w-full" />
                <h3 className="font-[var(--font-heading)] text-2xl text-[#25221F]">
                  Thoughtfully
                </h3>
                <p className="mt-1 text-xs text-[#77716A]">
                  Selected fragrances
                </p>
              </div>

              <div className="group rounded-2xl border border-[#E8E1D6] bg-white/80 p-5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#B08D57]/50 hover:shadow-[0_18px_40px_rgba(37,34,31,0.10)] sm:p-6">
                <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded-full bg-gradient-to-r from-[#B08D57] to-[#D8C3A5] transition-all duration-500 group-hover:w-full" />
                <h3 className="font-[var(--font-heading)] text-2xl text-[#25221F]">
                  Personally
                </h3>
                <p className="mt-1 text-xs text-[#77716A]">
                  Chosen for you
                </p>
              </div>
            </div>

            <Link
              href="/#collection"
              className="group mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#25221F] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
            >
              Discover Our Collection
              <ArrowUpRight
                width={17}
                height={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
