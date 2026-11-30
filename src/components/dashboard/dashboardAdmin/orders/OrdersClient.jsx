"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Search,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Truck,
  XCircle,
} from "lucide-react";

const statuses = [
  "All",
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  Processing: "bg-purple-50 text-purple-700 border-purple-200",
  Shipped: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Delivered: "bg-green-50 text-green-700 border-green-200",
  Cancelled: "bg-red-50 text-red-700 border-red-200",
};

const formatPrice = (price) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(price || 0);

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-[#E8E1D6] bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#77716A]">{title}</p>
        <div className="rounded-xl bg-[#F8F5EF] p-3 text-[#B08D57]">
          <Icon size={20} />
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-semibold text-[#25221F]">{value}</h3>
    </div>
  );
}

export default function OrdersClient({ initialOrders, error }) {
  const [orders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        order.orderNumber?.toLowerCase().includes(searchValue) ||
        order.customer?.name?.toLowerCase().includes(searchValue) ||
        order.customer?.phone?.includes(searchValue);

      const matchesStatus =
        selectedStatus === "All" || order.orderStatus === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, selectedStatus]);

  const totalRevenue = orders
    .filter((order) => order.orderStatus !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "Pending",
  ).length;

  const completedOrders = orders.filter(
    (order) => order.orderStatus === "Delivered",
  ).length;

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        Failed to load orders. Please check your backend server and API URL.
      </div>
    );
  }

  return (
    <div className="my-4 mx-auto w-[calc(100%_-_2rem)] space-y-4">
      {/* Header */}
      <div>
        <p className="text-sm text-[#B08D57]">Order Management</p>
        <h1 className="mt-1 text-3xl font-semibold text-[#25221F]">Orders</h1>
        <p className="mt-2 text-sm text-[#77716A]">
          Manage and track all customer orders from one place.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Orders"
          value={orders.length}
          icon={ShoppingBag}
        />

        <StatCard title="Pending Orders" value={pendingOrders} icon={Clock} />

        <StatCard
          title="Delivered Orders"
          value={completedOrders}
          icon={CheckCircle2}
        />

        <StatCard
          title="Order Value"
          value={formatPrice(totalRevenue)}
          icon={Truck}
        />
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E8E1D6] bg-white">
        {/* Search and Filter */}
        <div className="flex flex-col gap-4 border-b border-[#E8E1D6] p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#25221F]">All Orders</h2>
            <p className="mt-1 text-sm text-[#77716A]">
              {filteredOrders.length} orders found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-xl border border-[#E8E1D6] px-3">
              <Search size={18} className="text-[#A49D93]" />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent py-2.5 text-sm outline-none sm:w-52"
              />
            </div>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-xl border border-[#E8E1D6] bg-white px-3 py-2.5 text-sm outline-none"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status === "All" ? "All Statuses" : status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <ShoppingBag size={36} className="text-[#B08D57]" />
            <h3 className="mt-4 font-semibold text-[#25221F]">
              No orders found
            </h3>
            <p className="mt-1 text-sm text-[#77716A]">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#F8F5EF] text-xs uppercase tracking-wider text-[#77716A]">
                <tr>
                  <th className="px-5 py-4 font-medium">Order</th>
                  <th className="px-5 py-4 font-medium">Customer</th>
                  <th className="px-5 py-4 font-medium">Date</th>
                  <th className="px-5 py-4 font-medium">Total</th>
                  <th className="px-5 py-4 font-medium">Payment</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E8E1D6]">
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="transition hover:bg-[#FAF8F4]">
                    <td className="px-5 py-5">
                      <p className="font-medium text-[#25221F]">
                        {order.orderNumber}
                      </p>
                      <p className="mt-1 text-xs text-[#A49D93]">
                        {order.items?.length || 0} products
                      </p>
                    </td>

                    <td className="px-5 py-5">
                      <p className="font-medium text-[#25221F]">
                        {order.customer?.name}
                      </p>
                      <p className="mt-1 text-xs text-[#77716A]">
                        {order.customer?.phone}
                      </p>
                    </td>

                    <td className="px-5 py-5 text-sm text-[#77716A]">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="px-5 py-5 font-semibold text-[#25221F]">
                      {formatPrice(order.total)}
                    </td>

                    <td className="px-5 py-5">
                      <p className="text-sm text-[#25221F]">
                        {order.paymentMethod}
                      </p>
                      <p className="mt-1 text-xs text-[#77716A]">
                        {order.paymentStatus}
                      </p>
                    </td>

                    <td className="px-5 py-5">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
                          statusStyles[order.orderStatus] ||
                          "border-gray-200 bg-gray-50 text-gray-600"
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
