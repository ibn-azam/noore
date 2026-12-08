"use client";

import { ShoppingBag } from "@gravity-ui/icons";
import { useCart } from "@/components/CartProvider";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function AddToCartButton({
  product,
  className,
  redirectToCart = false,
  children,
}) {
  const { addToCart } = useCart();
  const router = useRouter();

  // Add product to cart
  const handleAddToCart = async (product) => {
    try {
      const productId = product?._id ?? product?.id;

      const result = await addToCart(productId, {
        returnTo: redirectToCart ? "/cart" : undefined,
      });

      if (result.success) {
        toast.success("Added to cart");
        if (redirectToCart) {
          router.push("/cart");
        }
      } else {
        toast.error(result.message || "Failed to add to cart.");
      }
    } catch (error) {
      toast.error(error?.message || "Failed to add to cart.");
    }
  };

  return (
    <button
      type="button"
      onClick={() => handleAddToCart(product)}
      aria-label={
        redirectToCart
          ? `Order ${product.name} now`
          : `Add ${product.name} to cart`
      }
      className={className}
    >
      {children ?? <ShoppingBag width={18} height={18} />}
    </button>
  );
}
