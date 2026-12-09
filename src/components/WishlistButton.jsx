"use client";

import { useState } from "react";
import { Heart } from "@gravity-ui/icons";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function WishlistButton({
  productId,
  isWishlisted = false,
  onWishlistChange,
  disabled = false,
  className = "",
}) {
  const [loading, setLoading] = useState(false);

  const handleWishlist = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (loading || disabled) return;

    try {
      setLoading(true);

      const result = await authClient.token();
      const token = result?.data?.token || result?.token;

      if (!token) {
        toast.error("Please login to manage your wishlist.");
        return;
      }

      const response = await fetch(`${API_URL}/api/wishlist/${productId}`, {
        method: isWishlisted ? "DELETE" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update wishlist.");
      }

      onWishlistChange?.(!isWishlisted);

      toast.success(
        isWishlisted
          ? "Removed from your wishlist."
          : "Added to your wishlist.",
      );
    } catch (error) {
      console.error("Wishlist Error:", error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleWishlist}
      disabled={loading || disabled}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      className={`${className} ${
        loading || disabled ? "cursor-not-allowed opacity-60" : ""
      }`}
    >
      <Heart
        className={`h-5 w-5 transition-all ${
          isWishlisted ? "fill-[#B08D57] text-[#B08D57]" : "text-[#37312B]"
        }`}
      />
    </button>
  );
}
