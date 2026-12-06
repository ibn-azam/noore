
import { QuoteOpen, StarFill } from "@gravity-ui/icons";
import Reveal from "@/components/motion/Reveal";

const testimonials = [
  {
    id: 1,
    name: "Mubin Ahmed",
    location: "Sylhet",
    initials: "AR",
    rating: 5,
    product: "Dior Sauvage",
    review:
      "Absolutely loved the fragrance! It feels elegant and unique. The overall experience was lovely, and I'm looking forward to trying more scents from Noore.",
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    location: "Sylhet",
    initials: "NJ",
    rating: 5,
    product: "Velvet Bloom",
    review:
      "The fragrance has such a beautiful character. I really enjoyed exploring the collection and the ordering experience was simple and convenient.",
  },
  {
    id: 3,
    name: "Mahfuj Ahmed",
    location: "Sylhet",
    initials: "SA",
    rating: 5,
    product: "Vampire Blood",
    review:
      "A lovely fragrance choice! I appreciate the attention to presentation and the overall experience. Definitely worth exploring the collection.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F8F5EF_100%)] py-20 md:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-[#B08D57]/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#D8C3A5]/20 blur-3xl" />
      <div className="container-custom relative">

        {/* Section Heading */}
        <Reveal>
        <div className="mx-auto mb-14 max-w-2xl text-center md:mb-16">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="inline-flex items-center gap-3 rounded-full border border-[#B08D57]/30 bg-white px-4 py-2 shadow-sm">
              <span className="h-px w-8 bg-[#B08D57]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B08D57]">
                Words From Our Customers
              </span>
              <span className="h-px w-8 bg-[#B08D57]" />
            </span>
          </div>

          <h2 className="font-[var(--font-heading)] text-4xl font-medium leading-tight text-[#25221F] sm:text-5xl md:text-6xl">
            Loved for Every
            <span className="block italic text-[#B08D57]">
              Little Detail.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#77716A] md:text-base">
            Every fragrance tells a story. Discover what customers have
            to say about their experience with Noore.
          </p>
        </div>
        </Reveal>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.id} className="h-full" delay={index * 0.12}>
            <article
              className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-7 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)] md:p-9"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Quote Icon */}
              <div className="absolute right-7 top-7 text-[#B08D57]/20 transition-colors group-hover:text-[#B08D57]/40">
                <QuoteOpen width={42} height={42} />
              </div>

              {/* Rating */}
              <div className="mb-7 flex gap-1">
                {Array.from({ length: testimonial.rating }).map(
                  (_, index) => (
                    <StarFill
                      key={index}
                      width={15}
                      height={15}
                      className="text-[#B08D57]"
                    />
                  )
                )}
              </div>

              {/* Review */}
              <p className="flex-1 font-[var(--font-heading)] text-xl leading-8 text-[#37312B] md:text-2xl">
                &ldquo;{testimonial.review}&rdquo;
              </p>

              {/* Product */}
              <div className="mt-7 inline-flex w-fit rounded-full border border-[#B08D57]/25 bg-[#F8F5EF] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8D7045]">
                Purchased: {testimonial.product}
              </div>

              {/* Customer Details */}
              <div className="mt-8 flex items-center gap-4 border-t border-[#E8E1D6] pt-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] font-[var(--font-heading)] text-lg text-white shadow-md shadow-[#B08D57]/30">
                  {testimonial.initials}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#25221F]">
                    {testimonial.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#77716A]">
                    {testimonial.location}, Bangladesh
                  </p>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom Message */}
        <Reveal>
        <div className="mt-14 border-t border-[#E8E1D6] pt-8 text-center">
          <p className="font-[var(--font-heading)] text-2xl italic text-[#77716A] md:text-3xl">
            Your experience could be our next beautiful story.
          </p>
        </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
