
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShoppingBag } from "@gravity-ui/icons";
import Reveal from "@/components/motion/Reveal";

const WHATSAPP_NUMBER = "8801753071140";

async function getFeaturedPerfumes() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/featuredPerfume`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch perfumes");
    }

    const result = await response.json();

    // Show only the first 4 products
    return (result.perfumes || []).slice(0, 4);
  } catch (error) {
    console.error("Error fetching featured perfumes:", error);
    return [];
  }
}

const FeaturedCollection = async () => {
  const products = await getFeaturedPerfumes();

  return (
    <section
      id="collection"
      className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#F8F5EF_0%,#FFFFFF_100%)] py-20 md:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-[#B08D57]/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#D8C3A5]/20 blur-3xl" />
      <div className="container-custom relative">

        
<Reveal>
{/* Section Heading */}
<div className="mb-14 text-center md:mb-16">
  {/* Eyebrow */}
  <div className="mb-5 flex items-center justify-center gap-3">
    <span className="inline-flex items-center gap-3 rounded-full border border-[#B08D57]/30 bg-white/80 px-4 py-2 shadow-sm">
      <span className="h-px w-8 bg-[#B08D57]" />

      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B08D57] sm:text-xs">
        The Noore Collection
      </span>

      <span className="h-px w-8 bg-[#B08D57]" />
    </span>
  </div>

  {/* Heading */}
  <h2 className="mx-auto max-w-3xl font-[var(--font-heading)] text-4xl font-medium leading-[1.15] text-[#25221F] sm:text-5xl md:text-6xl">
    Discover Your
    <span className="mt-1 block italic text-[#B08D57]">
      Signature Scent.
    </span>
  </h2>

  {/* Description */}
  <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#77716A] md:text-base">
    Explore our carefully selected fragrances, created to
    complement your personality and leave a lasting impression.
  </p>

  {/* Explore Button */}
  <Link
    href="/collection"
    className="group mt-8 inline-flex items-center justify-center gap-3 rounded-full border border-[#25221F]/20 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-white hover:shadow-lg hover:shadow-[#B08D57]/25"
  >
    Explore All Fragrances

    <ArrowUpRight
      width={16}
      height={16}
      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
    />
  </Link>
</div>
</Reveal>


        {/* Product Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => {
              const message = `Hello Noore! I'm interested in ordering ${product.name}. Please share more details.`;

              const orderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

              return (
                <Reveal key={product._id} className="h-full" delay={index * 0.08}>
                <article
                  className="group flex h-full flex-col rounded-[20px] bg-white p-3 shadow-[0_10px_40px_rgba(37,34,31,0.06)] ring-1 ring-[#E8E1D6] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)] hover:ring-[#B08D57]/40"
                >
                  {/* Product Image */}
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[#EDE7DC]">
                    <Image
                      src={product.image}
                      alt={`${product.name} fragrance bottle`}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Badge */}
                    {product.badge && (
                      <span className="absolute left-4 top-4 z-10 rounded-full bg-white/95 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#8D7045] shadow-md backdrop-blur">
                        {product.badge}
                      </span>
                    )}

                    {/* Quick Order */}
                    <Link
                      href={orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order ${product.name} on WhatsApp`}
                      className="absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#25221F] shadow-lg backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-[#B08D57] hover:text-white opacity-100 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
                    >
                      <ShoppingBag width={18} height={18} />
                    </Link>
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B08D57]">
                      {product.category}
                    </p>

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-[var(--font-heading)] text-2xl font-medium text-[#25221F] transition-colors group-hover:text-[#B08D57]">
                        {product.name}
                      </h3>

                      <ArrowUpRight
                        width={18}
                        height={18}
                        className="mt-1 shrink-0 text-[#B08D57] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>

                    <p className="mt-2 text-xs leading-6 text-[#77716A]">
                      {product.description}
                    </p>

                    {/* Price */}
                    <div className="mb-5 mt-4 flex items-center gap-3">
                      <span className="font-[var(--font-heading)] text-xl font-semibold text-[#25221F]">
                        ৳{Number(product.price).toLocaleString("en-BD")}
                      </span>

                      {product.oldPrice && (
                        <span className="text-sm text-[#A49D93] line-through">
                          ৳{Number(product.oldPrice).toLocaleString("en-BD")}
                        </span>
                      )}
                    </div>

                    {/* Order Button */}
                      <Link
                        href={orderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto flex w-full items-center justify-center gap-2 rounded-full bg-[#25221F] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-md shadow-[#25221F]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-lg hover:shadow-[#B08D57]/25"
                      >
                        Order Now
                        <ArrowRight width={15} height={15} />
                      </Link>
                    </div>
                </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <Reveal>
          <div className="rounded-[20px] border border-dashed border-[#B08D57]/40 bg-white/70 px-6 py-16 text-center">
            <h3 className="font-[var(--font-heading)] text-3xl text-[#25221F]">
              No Fragrances Available
            </h3>

            <p className="mt-3 text-sm text-[#77716A]">
              Our collection is being updated. Please check back soon.
            </p>
          </div>
          </Reveal>
        )}

        {/* Bottom Note */}
        <Reveal>
        <div className="mt-16 flex flex-col items-center justify-center gap-3 border-t border-[#E8E1D6] pt-8 text-center">
          <p className="font-[var(--font-heading)] text-2xl italic text-[#77716A]">
            Find the fragrance that feels like you.
          </p>

          <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent" />
        </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FeaturedCollection;
