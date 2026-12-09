"use client";

import { useEffect, useState } from "react";
import { Heart } from "@gravity-ui/icons";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function WishlistButton({
  productId,
  className = "",
  disabled = false,
  isWishlisted: initialIsWishlisted,
  onWishlistChange,
}) {
  const [isWishlisted, setIsWishlisted] = useState(
    initialIsWishlisted ?? false,
  );
  const [loading, setLoading] = useState(false);

  // Fetch wishlist status when the component loads.
  useEffect(() => {
    let isMounted = true;

    const fetchWishlist = async () => {
      try {
        const result = await authClient.token();
        const token = result?.data?.token || result?.token;

        if (!token) return;

        const response = await fetch(`${API_URL}/api/wishlist`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load wishlist");
        }

        const exists = (data.wishlist || []).some(
          (item) => String(item._id) === String(productId),
        );

        if (isMounted) {
          setIsWishlisted(exists);
          onWishlistChange?.(exists);
        }
      } catch (error) {
        console.error("Wishlist Error:", error);
      }
    };

    fetchWishlist();

    return () => {
      isMounted = false;
    };
  }, [productId]);

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (loading || disabled) return;

    setLoading(true);

    const nextStatus = !isWishlisted;

    try {
      const result = await authClient.token();
      const token = result?.data?.token || result?.token;

      if (!token) {
        toast.error("Please login to use your wishlist.");
        return;
      }

      const response = await fetch(`${API_URL}/api/wishlist/${productId}`, {
        method: nextStatus ? "POST" : "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Wishlist update failed");
      }

      setIsWishlisted(nextStatus);
      onWishlistChange?.(nextStatus);

      toast.success(nextStatus ? "Added to wishlist" : "Removed from wishlist");
    } catch (error) {
      console.error("Wishlist Update Error:", error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleWishlist}
      disabled={loading || disabled}
      className={`${className} ${
        loading || disabled ? "cursor-not-allowed opacity-60" : ""
      }`}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart
        className={`h-5 w-5 transition-colors ${
          isWishlisted ? "fill-[#B08D57] text-[#B08D57]" : "text-[#37312B]"
        }`}
      />
    </button>
  );
}
