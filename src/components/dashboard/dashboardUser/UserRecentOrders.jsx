import React from "react";
import Link from "next/link";
import Image from "next/image";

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
    <div className="overflow-hidden rounded-2xl border border-[#E8E1D6] bg-white">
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
          className="text-sm font-semibold text-[#B08D57] transition-colors hover:text-[#25221F]"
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
          <div className="p-10 text-center">
            <h3 className="font-heading text-xl font-semibold text-[#25221F]">
              No orders yet
            </h3>
            <p className="mt-2 text-sm text-[#77716A]">
              Your recent purchases will appear here.
            </p>
            <Link
              href="/collections"
              className="mt-4 inline-block text-sm font-semibold text-[#B08D57] hover:text-[#25221F]"
            >
              Explore Collection →
            </Link>
          </div>
        ) : (
          recentOrders.map((order) => {
            const firstProduct = order.items?.[0];

            return (
              <div
                key={order._id}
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
                  <p className="font-semibold text-[#25221F]">
                    ৳{Number(order.total || 0).toLocaleString("en-BD")}
                  </p>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      statusStyles[order.orderStatus] ||
                      "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {order.orderStatus}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default UserRecentOrders;
