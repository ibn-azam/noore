
import {
  Gem,
  Heart,
  Comment,
  Gift,
} from "@gravity-ui/icons";
import Reveal from "@/components/motion/Reveal";

const features = [
  {
    id: 1,
    icon: Gem,
    title: "Thoughtfully Selected",
    description:
      "Explore a carefully selected collection of fragrances for different tastes and occasions.",
  },
  {
    id: 2,
    icon: Heart,
    title: "A Personal Experience",
    description:
      "Find a fragrance that reflects your personality and makes every moment feel special.",
  },
  {
    id: 3,
    icon: Comment,
    title: "Easy Ordering",
    description:
      "Connect with us directly to ask questions and place your fragrance order through WhatsApp.",
  },
  {
    id: 4,
    icon: Gift,
    title: "Perfect for Gifting",
    description:
      "Discover fragrance options for birthdays, celebrations, and thoughtful everyday gifts.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-[#F8F5EF] py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#B08D57]/10 blur-3xl" />
      <div className="container-custom relative">

        {/* Section Heading */}
        <Reveal>
        <div className="mx-auto mb-14 max-w-2xl text-center md:mb-16">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="inline-flex items-center gap-3 rounded-full border border-[#B08D57]/30 bg-white/80 px-4 py-2 shadow-sm">
              <span className="h-px w-8 bg-[#B08D57]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B08D57]">
                The Noore Difference
              </span>
              <span className="h-px w-8 bg-[#B08D57]" />
            </span>
          </div>

          <h2 className="font-[var(--font-heading)] text-4xl font-medium leading-tight text-[#25221F] sm:text-5xl md:text-6xl">
            Why Choose
            <span className="italic text-[#B08D57]"> Noore?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#77716A] md:text-base">
            We want finding your next favourite fragrance to feel as special
            as wearing it.
          </p>
        </div>
        </Reveal>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Reveal key={feature.id} className="h-full" delay={index * 0.1}>
              <div
                className="group relative h-full overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-7 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)] md:p-8"
              >
                <span aria-hidden="true" className="pointer-events-none absolute -right-1 top-3 select-none font-[var(--font-heading)] text-6xl font-semibold italic leading-none text-[#B08D57]/10 transition-colors duration-300 group-hover:text-[#B08D57]/20">
                  {feature.id}
                </span>
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Icon */}
                <div className="relative mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
                  <Icon width={23} height={23} />
                </div>

                {/* Content */}
                <h3 className="relative font-[var(--font-heading)] text-2xl font-medium text-[#25221F]">
                  {feature.title}
                </h3>

                <p className="relative mt-4 text-sm leading-7 text-[#77716A]">
                  {feature.description}
                </p>

                {/* Bottom Accent */}
                <div className="relative mt-8 h-px w-10 bg-gradient-to-r from-[#B08D57] to-[#D8C3A5] transition-all duration-500 group-hover:w-full" />
              </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <Reveal>
        <div className="mt-14 text-center">
          <p className="font-[var(--font-heading)] text-2xl italic text-[#77716A] md:text-3xl">
            Your fragrance. Your identity. Your Noore.
          </p>
        </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WhyChooseUs;
