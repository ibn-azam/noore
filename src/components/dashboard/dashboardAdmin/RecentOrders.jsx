
"use client";

import React from "react";
import { ArrowRight, Eye } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";

const statusStyles = {
  Delivered: "bg-emerald-50 text-emerald-700",
  Processing: "bg-blue-50 text-blue-700",
  Confirmed: "bg-indigo-50 text-indigo-700",
  Shipped: "bg-purple-50 text-purple-700",
  Pending: "bg-amber-50 text-amber-700",
  Cancelled: "bg-red-50 text-red-700",
};

function RecentOrders({ orders = [], loading = false }) {
  // Show the five newest orders
  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatCurrency = (amount) =>
    `৳ ${Number(amount || 0).toLocaleString("en-BD")}`;

  const getOrderId = (id) =>
    id ? `#NR-${id.slice(-6).toUpperCase()}` : "—";

  const getProductNames = (items = []) => {
    if (!items.length) return "No products";

    const firstProduct =
      items[0].name ||
      items[0].productName ||
      items[0].title ||
      "Product";

    return items.length > 1
      ? `${firstProduct} +${items.length - 1} more`
      : firstProduct;
  };

  return (
    <Reveal>
    <section className="overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#E8E1D6] p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-[#25221F]">
            Recent Orders
          </h2>
          <p className="mt-1 text-sm text-[#77716A]">
            Keep track of your latest customer orders.
          </p>
        </div>

        <Link
          href="/dashboard/admin/orders"
          className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#B08D57] underline decoration-[#B08D57]/40 underline-offset-4 transition-all hover:text-[#25221F] hover:decoration-[#B08D57]"
        >
          View All Orders
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-200 text-left">
          <thead>
            <tr className="bg-[#FDFBF7] text-xs uppercase tracking-wider text-[#77716A]">
              <th className="px-5 py-4 font-semibold">Order ID</th>
              <th className="px-5 py-4 font-semibold">Customer</th>
              <th className="px-5 py-4 font-semibold">Product</th>
              <th className="px-5 py-4 font-semibold">Date</th>
              <th className="px-5 py-4 font-semibold">Amount</th>
              <th className="px-5 py-4 font-semibold">Payment</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 text-right font-semibold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#F0EBE3]">
            {loading ? (
              <tr>
                <td colSpan="8" className="px-5 py-10 text-center text-sm text-[#77716A]">
                  Loading recent orders...
                </td>
              </tr>
            ) : recentOrders.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-5 py-10 text-center text-sm text-[#77716A]">
                  No orders found.
                </td>
              </tr>
            ) : (
              recentOrders.map((order) => {
                const status = order.orderStatus || "Pending";

                return (
                  <tr
                    key={order._id}
                    className="transition-colors hover:bg-[#FDFBF7]"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-[#B08D57]">
                      {getOrderId(order._id)}
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-[#25221F]">
                        {order.customer?.name || "Customer"}
                      </p>
                      <p className="mt-1 text-xs text-[#A49D93]">
                        {order.customer?.email || order.email || order.userId || "—"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#55504A]">
                      {getProductNames(order.items)}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#77716A]">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-[var(--font-heading)] text-lg font-semibold text-[#25221F]">
                      {formatCurrency(order.total)}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#77716A]">
                      {order.paymentMethod || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm ring-1 ring-black/5 ${
                          statusStyles[status] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <Link
                        href="/dashboard/admin/orders"
                        aria-label={`View ${getOrderId(order._id)}`}
                        className="inline-flex size-8 items-center justify-center rounded-full text-[#77716A] transition-all duration-300 hover:scale-105 hover:bg-[#B08D57] hover:text-white hover:shadow-md"
                      >
                        <Eye size={17} />
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
    </Reveal>
  );
}

export default RecentOrders;
