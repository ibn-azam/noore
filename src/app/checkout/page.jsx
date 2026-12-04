"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { toast } from "sonner";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";


const formatPrice = (price) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(num(price));

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function qty(value) {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n >= 1 ? n : 1;
}

function itemKey(item, index) {
  return item?._id ?? item?.id ?? item?.name ?? index;
}

const inputStyle =
  "w-full rounded-md border border-[#E8E1D6] bg-white px-4 py-3 text-sm text-[#25221F] outline-none transition placeholder:text-[#A49D93] focus:border-[#B08D57]";

export default function CheckoutPage() {
  const router = useRouter();
  const { items = [], loading, fetchCart, clearCart } = useCart();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const [shippingAddress, setShippingAddress] = useState({
    address: "",
    area: "",
    city: "",
    postalCode: "",
  });

  const subtotal = items.reduce(
    (total, item) => total + num(item.price) * qty(item.quantity),
    0
  );

  // Keep this consistent with DELIVERY_CHARGE in your Express API.
  const deliveryCharge = 0;
  const total = subtotal + deliveryCharge;

  const handleCustomerChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddressChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!items.length) {
      toast.error("Your cart is empty.");
      return;
    }

    try {
      setIsSubmitting(true);

      const result = await authClient.token().catch(() => null);
      const token = result?.data?.token || result?.token;

      if (!token) {
        throw new Error(
          "Authentication token not found. Please log in again."
        );
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
          body: JSON.stringify({
            customer,
            shippingAddress,
          }),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "Failed to place your order."
        );
      }

      // Refresh cart from MongoDB
      await fetchCart();

      clearCart();

      toast.success("Your order has been placed successfully!");

      const params = new URLSearchParams({
        orderNumber: data?.orderNumber ?? "",
        total: String(data?.total ?? total),
      });

      router.push(`/order-success?${params.toString()}`);
    } catch (error) {
      console.error("Order submission error:", error);
      toast.error(error?.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#F8F5EF]">
        <p className="text-sm tracking-wide text-[#77716A]">
          Loading your checkout...
        </p>
      </main>
    );
  }

  if (!items.length) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F8F5EF] px-5 text-center">
        <p className="mb-3 text-xs tracking-[0.3em] text-[#B08D57]">
          NOORE COLLECTION
        </p>

        <h1 className="font-serif text-4xl text-[#25221F]">
          Your cart is empty
        </h1>

        <p className="mt-3 text-sm text-[#77716A]">
          Discover your next signature fragrance.
        </p>

        <Link
          href="/collection"
          className="mt-8 bg-[#25221F] px-8 py-3 text-xs tracking-[0.2em] text-white transition hover:bg-[#B08D57]"
        >
          EXPLORE COLLECTION
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs tracking-[0.35em] text-[#B08D57]">
            COMPLETE YOUR PURCHASE
          </p>

          <h1 className="font-serif text-4xl text-[#25221F] md:text-5xl">
            Checkout
          </h1>

          <p className="mt-4 text-sm text-[#77716A]">
            A few details before your fragrance arrives.
          </p>
        </div>

        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_420px]"
        >
          {/* Customer information */}
          <div className="space-y-8">
            <section className="border border-[#E8E1D6] bg-white p-6 md:p-8">
              <div className="mb-7">
                <p className="text-xs tracking-[0.25em] text-[#B08D57]">
                  01 / CUSTOMER DETAILS
                </p>

                <h2 className="mt-2 font-serif text-2xl text-[#25221F]">
                  Contact Information
                </h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-xs tracking-wide text-[#37312B]">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={customer.name}
                    onChange={handleCustomerChange}
                    placeholder="Enter your full name"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs tracking-wide text-[#37312B]">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={customer.phone}
                    onChange={handleCustomerChange}
                    placeholder="01XXXXXXXXX"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs tracking-wide text-[#37312B]">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={customer.email}
                    onChange={handleCustomerChange}
                    placeholder="example@email.com"
                    className={inputStyle}
                  />
                </div>
              </div>
            </section>

            {/* Shipping information */}
            <section className="border border-[#E8E1D6] bg-white p-6 md:p-8">
              <div className="mb-7">
                <p className="text-xs tracking-[0.25em] text-[#B08D57]">
                  02 / DELIVERY DETAILS
                </p>

                <h2 className="mt-2 font-serif text-2xl text-[#25221F]">
                  Shipping Address
                </h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-xs tracking-wide text-[#37312B]">
                    Full Address *
                  </label>

                  <textarea
                    name="address"
                    value={shippingAddress.address}
                    onChange={handleAddressChange}
                    placeholder="House number, road number, building..."
                    rows={3}
                    className={`${inputStyle} resize-none`}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs tracking-wide text-[#37312B]">
                    Area / Neighborhood
                  </label>

                  <input
                    type="text"
                    name="area"
                    value={shippingAddress.area}
                    onChange={handleAddressChange}
                    placeholder="Enter your area"
                    className={inputStyle}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs tracking-wide text-[#37312B]">
                      City *
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={shippingAddress.city}
                      onChange={handleAddressChange}
                      placeholder="Enter your city"
                      className={inputStyle}
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs tracking-wide text-[#37312B]">
                      Postal Code
                    </label>

                    <input
                      type="text"
                      name="postalCode"
                      value={shippingAddress.postalCode}
                      onChange={handleAddressChange}
                      placeholder="Postal code"
                      className={inputStyle}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Payment method */}
            <section className="border border-[#E8E1D6] bg-white p-6 md:p-8">
              <p className="text-xs tracking-[0.25em] text-[#B08D57]">
                03 / PAYMENT
              </p>

              <h2 className="mt-2 font-serif text-2xl text-[#25221F]">
                Payment Method
              </h2>

              <div className="mt-6 flex items-center gap-4 border border-[#B08D57] bg-[#F8F5EF] p-4">
                <div className="flex size-5 items-center justify-center rounded-full border border-[#B08D57]">
                  <div className="size-2.5 rounded-full bg-[#B08D57]" />
                </div>

                <div>
                  <p className="text-sm font-medium text-[#25221F]">
                    Cash on Delivery
                  </p>

                  <p className="mt-1 text-xs text-[#77716A]">
                    Pay when your order arrives.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Order summary */}
          <aside className="h-fit border border-[#E8E1D6] bg-white p-6 md:p-8 lg:sticky lg:top-8">
            <p className="text-xs tracking-[0.25em] text-[#B08D57]">
              YOUR ORDER
            </p>

            <h2 className="mt-2 font-serif text-2xl text-[#25221F]">
              Order Summary
            </h2>

            <div className="mt-7 space-y-5">
              {items.map((item, index) => (
                <div
                  key={itemKey(item, index)}
                  className="flex gap-4"
                >
                  <div className="size-20 shrink-0 overflow-hidden bg-[#F8F5EF]">
                    {item.image && (
                      <Image
                      width={100}
                      height={100}
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium text-[#25221F]">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#77716A]">
                      {item.category}
                    </p>

                    <p className="mt-2 text-xs text-[#77716A]">
                      Qty: {qty(item.quantity)}
                    </p>
                  </div>

                  <p className="whitespace-nowrap text-sm text-[#25221F]">
                    {formatPrice(num(item.price) * qty(item.quantity))}
                  </p>
                </div>
              ))}
            </div>

            <div className="my-7 border-t border-[#E8E1D6]" />

            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-[#77716A]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-[#77716A]">
                <span>Delivery Charge</span>
                <span>{formatPrice(deliveryCharge)}</span>
              </div>

              <div className="border-t border-[#E8E1D6] pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#25221F]">
                    Total
                  </span>

                  <span className="font-serif text-2xl text-[#B08D57]">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-8 w-full bg-[#25221F] px-6 py-4 text-xs tracking-[0.2em] text-white transition hover:bg-[#B08D57] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "PLACING YOUR ORDER..." : "PLACE ORDER"}
            </button>

            <p className="mt-4 text-center text-xs leading-6 text-[#A49D93]">
              By placing your order, you agree to our terms and conditions.
            </p>

            <Link
              href="/cart"
              className="mt-5 block text-center text-xs tracking-wide text-[#77716A] underline underline-offset-4 transition hover:text-[#B08D57]"
            >
              Return to Cart
            </Link>
          </aside>
        </form>
      </div>
    </main>
  );
}