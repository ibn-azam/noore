"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, TrashBin } from "@gravity-ui/icons";
import { useCart } from "@/components/CartProvider";
import { toast } from "sonner";
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import MotionProvider from "@/components/motion/MotionProvider";

const initialWishlist = [
  {
    id: "1",
    name: "Oud Royale",
    category: "Woody & Oriental",
    price: 4500,
    oldPrice: 5200,
    image: "https://i.ibb.co.com/your-image.jpg",
  },
  {
    id: "2",
    name: "Velvet Rose",
    category: "Floral",
    price: 3200,
    oldPrice: 3800,
    image: "https://i.ibb.co.com/your-image.jpg",
  },
  {
    id: "3",
    name: "Amber Essence",
    category: "Warm & Spicy",
    price: 2800,
    oldPrice: null,
    image: "https://i.ibb.co.com/your-image.jpg",
  },
  {
    id: "4",
    name: "Royal Musk",
    category: "Fresh & Musky",
    price: 5500,
    oldPrice: 6000,
    image: "https://i.ibb.co.com/your-image.jpg",
  },
];

function WishlistPage() {
  const [wishlist, setWishlist] = useState(initialWishlist);
  const { addToCart } = useCart();

  const handleRemove = (id) => {
    setWishlist((prev) => prev.filter((product) => product.id !== id));
    toast.success("Product removed from wishlist.");
  };

  const handleAddToCart = async (product) => {
    // addToCart expects a product id, not the whole product object
    const productId = product?._id ?? product?.id;
    const result = await addToCart(productId);

    if (result.success) {
      toast.success(`${product.name} added to cart!`);
    } else {
      toast.error(result.message || "Failed to add to cart.");
    }
  };

  return (
    <MotionProvider>
    <div className="mx-auto w-[calc(100%_-_2rem)] space-y-5 py-6 md:py-8">
      {/* Page Header */}
      <Reveal>
      <div>
        <p className="inline-flex items-center rounded-full border border-[#B08D57]/30 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D57] shadow-sm">
          My Account
        </p>

        <h1 className="mt-4 font-heading text-4xl font-medium leading-tight text-[#25221F] md:text-5xl">
          My Wishlist
        </h1>

        <p className="mt-3 text-sm leading-7 text-[#77716A]">
          Your favourite fragrances, all in one place.
        </p>
      </div>
      </Reveal>

      {/* Wishlist Summary */}
      <Reveal delay={0.08}>
      <div className="group flex items-center justify-between rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(37,34,31,0.10)] md:p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
            <Heart width={23} height={23} />
          </div>

          <div>
            <h2 className="font-semibold text-[#25221F]">Saved Products</h2>
            <p className="mt-1 text-sm text-[#77716A]">
              {wishlist.length} {wishlist.length === 1 ? "product" : "products"}{" "}
              saved
            </p>
          </div>
        </div>

        <span className="font-heading text-4xl font-semibold text-[#B08D57]">
          {wishlist.length.toString().padStart(2, "0")}
        </span>
      </div>
      </Reveal>

      {/* Wishlist Products */}
      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {wishlist.map((product, index) => (
            <Reveal key={product.id} className="h-full" delay={(index % 3) * 0.08}>
            <div
              className="group flex h-full flex-col rounded-[20px] bg-white p-3 shadow-[0_10px_40px_rgba(37,34,31,0.06)] ring-1 ring-[#E8E1D6] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)] hover:ring-[#B08D57]/40"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#F8F5EF]">
                <Image
                width={100}
                height={100}
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <button
                  type="button"
                  onClick={() => handleRemove(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-red-500 shadow-md backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-red-50"
                >
                  <Heart width={19} height={19} />
                </button>
              </div>

              {/* Product Information */}
              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B08D57]">
                  {product.category}
                </p>

                <h3 className="mt-2 font-heading text-2xl font-semibold text-[#25221F] transition-colors group-hover:text-[#B08D57]">
                  {product.name}
                </h3>

                <div className="mb-5 mt-3 flex items-center gap-3">
                  <span className="font-[var(--font-heading)] text-xl font-semibold text-[#25221F]">
                    ৳{product.price.toLocaleString("en-BD")}
                  </span>

                  {product.oldPrice && (
                    <span className="text-sm text-[#99918A] line-through">
                      ৳{product.oldPrice.toLocaleString("en-BD")}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-auto flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#25221F] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-md shadow-[#25221F]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-lg hover:shadow-[#B08D57]/25"
                  >
                    <ShoppingBag width={16} height={16} className="shrink-0" />
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemove(product.id)}
                    aria-label={`Delete ${product.name}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E8E1D6] bg-white text-[#77716A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                  >
                    <TrashBin width={18} height={18} />
                  </button>
                </div>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      ) : (
        /* Empty Wishlist */
        <Reveal>
        <div className="flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[#B08D57]/40 bg-white/70 px-5 py-20 text-center shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30">
            <Heart width={32} height={32} />
          </div>

          <h2 className="mt-6 font-heading text-2xl font-semibold text-[#25221F]">
            Your wishlist is empty
          </h2>

          <p className="mt-2 max-w-sm text-sm text-[#77716A]">
            Save your favourite fragrances here and come back whenever
            you&apos;re ready.
          </p>

          <Link href="/collection" className="mt-6 inline-flex items-center justify-center rounded-full bg-[#25221F] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30">
            Explore Collection
          </Link>
        </div>
        </Reveal>
      )}
    </div>
    </MotionProvider>
  );
}

export default WishlistPage;
