"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Magnifier,
  Sliders,
  ShoppingBag,
  ArrowUpRight,
  Xmark,
} from "@gravity-ui/icons";

import { useCart } from "@/components/CartProvider";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import Reveal from "@/components/motion/Reveal";
import WishlistButton from "@/components/WishlistButton";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function CollectionsClient({ perfumes = [] }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  // Wishlist state
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [wishlistLoading, setWishlistLoading] = useState(true);

  const { addToCart, cartCount } = useCart();

  // Fetch wishlist from database
  useEffect(() => {
    let isMounted = true;

    const fetchWishlist = async () => {
      try {
        const result = await authClient.token();
        const token = result?.data?.token || result?.token;

        if (!token) return;

        const response = await fetch(`${API_URL}/api/wishlist`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch wishlist.");
        }

        if (isMounted) {
          const ids = (data.wishlist || []).map((product) =>
            String(product._id),
          );

          setWishlistIds(new Set(ids));
        }
      } catch (error) {
        console.error("Wishlist Fetch Error:", error);
      } finally {
        if (isMounted) {
          setWishlistLoading(false);
        }
      }
    };

    fetchWishlist();

    return () => {
      isMounted = false;
    };
  }, []);

  // Update wishlist state when a heart is clicked
  const handleWishlistChange = (productId, isWishlisted) => {
    setWishlistIds((previous) => {
      const updated = new Set(previous);

      if (isWishlisted) {
        updated.add(String(productId));
      } else {
        updated.delete(String(productId));
      }

      return updated;
    });
  };

  // Add product to cart
  const handleAddToCart = async (product) => {
    try {
      const productId = product?._id ?? product?.id;

      const result = await addToCart(productId);

      if (result.success) {
        toast.success("Added to cart");
      } else {
        toast.error(result.message || "Failed to add to cart.");
      }
    } catch (error) {
      toast.error(error?.message || "Failed to add to cart.");
    }
  };

  // Get categories automatically from database products
  const categories = [
    "All",
    ...new Set(perfumes.map((product) => product.category).filter(Boolean)),
  ];

  // Search, filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...perfumes];

    // Search by product name
    if (search.trim()) {
      result = result.filter((product) =>
        product.name?.toLowerCase().includes(search.toLowerCase().trim()),
      );
    }

    // Filter by category
    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Sort by price or name
    if (sortBy === "low-to-high") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "high-to-low") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "name") {
      result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }

    return result;
  }, [perfumes, search, selectedCategory, sortBy]);

  // Clear all filters
  const handleClearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSortBy("featured");
  };

  return (
    <div className="relative overflow-x-clip bg-[linear-gradient(180deg,#F8F5EF_0%,#FFFFFF_100%)]">
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#B08D57]/15 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-40 h-[28rem] w-[28rem] rounded-full bg-[#D8C3A5]/25 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B08D57]/50 to-transparent"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-6 select-none font-[var(--font-heading)] text-[10rem] font-semibold italic leading-none text-[#B08D57]/5 md:text-[14rem]"
      >
        Noore
      </span>

      {/* Page Header */}
      <section className="relative z-10 px-5 pb-8 pt-14 text-center md:pb-12 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <Reveal delay={0.05}>
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="inline-flex items-center gap-3 rounded-full border border-[#B08D57]/30 bg-white/80 px-4 py-2 shadow-sm">
                <span className="h-px w-8 bg-[#B08D57]" />

                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B08D57]">
                  Discover Noore
                </span>

                <span className="h-px w-8 bg-[#B08D57]" />
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.12} y={28}>
            <h1 className="font-[var(--font-heading)] text-5xl font-medium leading-tight text-[#25221F] sm:text-6xl md:text-7xl">
              Our Fragrance
              <span className="block italic text-[#B08D57]">Collection.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#77716A] md:text-base">
              Explore our collection of carefully selected fragrances. Find a
              scent that reflects your personality and makes every moment
              unforgettable.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Collection Content */}
      <section className="container-custom relative z-10 py-10 md:py-14">
        {/* Search and Sorting */}
        <Reveal>
          <div className="mb-8 flex flex-col gap-5 rounded-[20px] border border-[#E8E1D6] bg-white/80 p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] backdrop-blur lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative w-full lg:max-w-md">
              <Magnifier
                width={19}
                height={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49D93]"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search your favourite fragrance..."
                className="w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 py-4 pl-12 pr-12 text-sm text-[#25221F] shadow-inner outline-none transition-all placeholder:text-[#A49D93] hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#77716A] transition-all hover:text-[#25221F]"
                >
                  <Xmark width={17} height={17} />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <Sliders
                width={18}
                height={18}
                className="shrink-0 text-[#B08D57]"
              />

              <span className="whitespace-nowrap text-xs font-semibold text-[#77716A]">
                Sort by:
              </span>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm text-[#25221F] shadow-inner outline-none transition-all hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15 sm:w-auto"
              >
                <option value="featured">Featured</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>
        </Reveal>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-xs font-semibold shadow-sm transition-all duration-300 hover:-translate-y-0.5 ${
                selectedCategory === category
                  ? "border-[#25221F] bg-[#25221F] text-white"
                  : "border-[#E8E1D6] bg-white/80 text-[#77716A] backdrop-blur hover:border-[#B08D57] hover:text-[#B08D57]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="mb-7 flex items-center justify-between border-b border-[#E8E1D6] pb-5">
          <p className="text-sm text-[#77716A]">
            Showing{" "}
            <span className="font-semibold text-[#25221F]">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "fragrance" : "fragrances"}
          </p>

          {(search || selectedCategory !== "All" || sortBy !== "featured") && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="text-xs font-semibold text-[#B08D57] underline decoration-[#B08D57]/40 underline-offset-4 transition-all hover:text-[#25221F] hover:decoration-[#B08D57]"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Cart Count */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p
            className="inline-flex items-center gap-2 rounded-full border border-[#E8E1D6] bg-white px-4 py-2 text-sm font-semibold text-[#25221F] shadow-sm"
            aria-live="polite"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#B08D57]"
            />
            Cart: {cartCount} {cartCount === 1 ? "item" : "items"}
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => {
              const message = `Hello Noore! I'm interested in ordering:

Product: ${product.name}
Price: ৳${Number(product.price).toLocaleString("en-BD")}

Please share more details.`;

              const orderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

              return (
                <Reveal
                  key={product._id}
                  className="h-full"
                  delay={(index % 4) * 0.08}
                >
                  <article className="group flex h-full flex-col rounded-[20px] bg-white p-3 shadow-[0_10px_40px_rgba(37,34,31,0.06)] ring-1 ring-[#E8E1D6] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)] hover:ring-[#B08D57]/40">
                    {/* Product Image */}
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[#EDE7DC]">
                      <Image
                        src={product.image}
                        alt={product.name || "Noore perfume"}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Product Badge */}
                      {product.badge && (
                        <span className="absolute left-4 top-4 z-10 rounded-full bg-white/95 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#8D7045] shadow-md backdrop-blur">
                          {product.badge}
                        </span>
                      )}

                      {/* Wishlist Button */}
                      <WishlistButton
                        productId={product._id}
                        isWishlisted={wishlistIds.has(String(product._id))}
                        onWishlistChange={(status) =>
                          handleWishlistChange(product._id, status)
                        }
                        disabled={wishlistLoading}
                        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-[#F8F5EF]"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B08D57]">
                        {product.category}
                      </p>

                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-[var(--font-heading)] text-2xl font-medium text-[#25221F] transition-colors group-hover:text-[#B08D57]">
                          {product.name}
                        </h2>

                        <Link
                          href={`/collection/${product._id}`}
                          className="cursor-pointer"
                        >
                          <ArrowUpRight
                            width={18}
                            height={18}
                            className="shrink-0 text-[#B08D57] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </Link>
                      </div>

                      <p className="mt-2 min-h-12 text-xs leading-6 text-[#77716A]">
                        {product.description}
                      </p>

                      {/* Price */}
                      <div className="mb-5 mt-3 flex items-center gap-3">
                        <span className="font-[var(--font-heading)] text-xl font-semibold text-[#25221F]">
                          ৳{Number(product.price).toLocaleString("en-BD")}
                        </span>

                        {product.oldPrice && (
                          <span className="text-sm text-[#A49D93] line-through">
                            ৳{Number(product.oldPrice).toLocaleString("en-BD")}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="mt-auto grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#D8CBB8] bg-white px-2 py-3.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white"
                        >
                          <ShoppingBag
                            width={14}
                            height={14}
                            className="shrink-0"
                          />
                          Add to Cart
                        </button>

                        <Link
                          href={orderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#25221F] px-2 py-3.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-white shadow-md shadow-[#25221F]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-lg hover:shadow-[#B08D57]/25"
                        >
                          Buy Now
                          <ArrowUpRight
                            width={14}
                            height={14}
                            className="shrink-0"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <Reveal>
            <div className="flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[#B08D57]/40 bg-white/70 px-6 py-20 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30">
                <Magnifier width={25} height={25} />
              </div>

              <h3 className="font-[var(--font-heading)] text-3xl text-[#25221F]">
                No Fragrances Found
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-7 text-[#77716A]">
                We couldn&apos;t find a perfume matching your search. Try
                another name or select a different category.
              </p>

              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-7 rounded-full bg-[#25221F] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
              >
                View All Fragrances
              </button>
            </div>
          </Reveal>
        )}
      </section>
    </div>
  );
}
