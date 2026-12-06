import React from "react";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";

function UserRecentOrders({ orders = [], loading = false }) {
  const statusStyles = {
    Delivered: "bg-green-50 text-green-700",
    Processing: "bg-blue-50 text-blue-700",
    Pending: "bg-amber-50 text-amber-700",
    Confirmed: "bg-purple-50 text-purple-700",
    Shipped: "bg-indigo-50 text-indigo-700",
    Cancelled: "bg-red-50 text-red-700",
  };

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 3);

  return (
    <Reveal>
    <div className="overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[#E8E1D6] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-[#25221F]">
            Recent Orders
          </h2>
          <p className="mt-1 text-sm text-[#77716A]">
            Keep track of your latest purchases.
          </p>
        </div>

        <Link
          href="/dashboard/user/orders"
          className="whitespace-nowrap text-sm font-semibold text-[#B08D57] underline decoration-[#B08D57]/40 underline-offset-4 transition-all hover:text-[#25221F] hover:decoration-[#B08D57]"
        >
          View All Orders →
        </Link>
      </div>

      {/* Orders */}
      <div className="divide-y divide-[#E8E1D6]">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#77716A]">
            Loading your recent orders...
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <h3 className="font-heading text-2xl font-semibold text-[#25221F]">
              No orders yet
            </h3>
            <p className="mt-2 text-sm text-[#77716A]">
              Your recent purchases will appear here.
            </p>
            <Link
              href="/collection"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#25221F] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
            >
              Explore Collection →
            </Link>
          </div>
        ) : (
          recentOrders.map((order, index) => {
            const firstProduct = order.items?.[0];

            return (
              <Reveal key={order._id} delay={index * 0.08}>
              <div
                className="flex flex-col gap-4 p-5 transition-colors hover:bg-[#FDFBF7] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Image
                    width={50}
                    height={50}
                    src={
                      firstProduct?.image ||
                      firstProduct?.imageUrl ||
                      "/placeholder.png"
                    }
                    alt={firstProduct?.name || "Perfume"}
                    className="h-16 w-16 rounded-xl border border-[#E8E1D6] bg-[#F8F5EF] object-cover"
                  />

                  <div>
                    <h3 className="font-medium text-[#25221F]">
                      {firstProduct?.name || "Order"}
                      {order.items?.length > 1 &&
                        ` + ${order.items.length - 1} more`}
                    </h3>

                    <p className="mt-1 text-xs text-[#77716A]">
                      Order #{order._id.slice(-8).toUpperCase()}
                    </p>

                    <p className="mt-1 text-xs text-[#99918A]">
                      {new Date(order.createdAt).toLocaleDateString("en-BD", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className="font-[var(--font-heading)] text-xl font-semibold text-[#25221F]">
                    ৳{Number(order.total || 0).toLocaleString("en-BD")}
                  </p>

                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm ring-1 ring-black/5 ${
                      statusStyles[order.orderStatus] ||
                      "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {order.orderStatus}
                  </span>
                </div>
              </div>
              </Reveal>
            );
          })
        )}
      </div>
    </div>
    </Reveal>
  );
}

export default UserRecentOrders;
