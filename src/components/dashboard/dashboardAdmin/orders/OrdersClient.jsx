"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Truck,
  Eye,
  X,
  MapPin,
  Phone,
  Mail,
  Package,
  LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { motion } from "motion/react";
import Reveal from "@/components/motion/Reveal";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const statuses = [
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
  }).format(Number(price || 0));

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

function StatCard({ title, value, icon: Icon, index }) {
  return (
    <Reveal className="h-full" delay={index * 0.08}>
    <div className="group relative h-full overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)]">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-1 top-3 select-none font-body! text-6xl font-semibold italic leading-none text-[#B08D57]/10 transition-colors duration-300 group-hover:text-[#B08D57]/20">
        {index + 1}
      </span>

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">{title}</p>

          <h3 className="mt-3 font-body! text-3xl font-semibold text-[#25221F]">{value}</h3>
        </div>

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
          <Icon size={21} />
        </div>
      </div>
    </div>
    </Reveal>
  );
}

function OrderDetailsModal({ order, onClose }) {
  if (!order) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#25221F]/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] bg-white shadow-[0_30px_70px_rgba(37,34,31,0.25)] ring-1 ring-black/5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E8E1D6] bg-white p-5">
          <div>
            <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-[#25221F]">
              Order Details
            </h2>
            <p className="mt-1 text-sm text-[#77716A]">{order.orderNumber}</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-[#F8F5EF] p-2 text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6 p-5">
          {/* Order Status */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-[#77716A]">Order Date</p>
              <p className="mt-1 font-medium text-[#25221F]">
                {formatDate(order.createdAt)}
              </p>
            </div>

            <span
              className={`rounded-full border px-4 py-2 text-sm font-medium ${
                statusStyles[order.orderStatus] || ""
              }`}
            >
              {order.orderStatus}
            </span>
          </div>

          {/* Customer Information */}
          <div className="rounded-2xl border border-[#E8E1D6] bg-[#FDFBF7] p-5 shadow-sm">
            <h3 className="mb-4 font-semibold text-[#25221F]">
              Customer Information
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#77716A]">Customer Name</p>
                <p className="mt-1 font-medium text-[#25221F]">
                  {order.customer?.name || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#77716A]">Phone Number</p>
                <p className="mt-1 flex items-center gap-2 font-medium text-[#25221F]">
                  <Phone size={15} />
                  {order.customer?.phone || "N/A"}
                </p>
              </div>

              <div className="sm:col-span-2">
                <p className="text-xs text-[#77716A]">Email Address</p>
                <p className="mt-1 flex items-center gap-2 font-medium text-[#25221F]">
                  <Mail size={15} />
                  {order.customer?.email || "Not provided"}
                </p>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="rounded-2xl border border-[#E8E1D6] bg-[#FDFBF7] p-5 shadow-sm">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-[#25221F]">
              <MapPin size={18} className="text-[#B08D57]" />
              Shipping Address
            </h3>

            <p className="text-sm leading-7 text-[#77716A]">
              {order.shippingAddress?.address}
              <br />
              {order.shippingAddress?.area && `${order.shippingAddress.area}, `}
              {order.shippingAddress?.city}
              <br />
              {order.shippingAddress?.postalCode}
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#25221F]">
              <Package size={18} className="text-[#B08D57]" />
              Ordered Products
            </h3>

            <div className="space-y-3">
              {order.items?.map((item, index) => (
                <div
                  key={`${item.productId}-${index}`}
                  className="flex items-center gap-4 rounded-2xl border border-[#E8E1D6] bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B08D57]/50 hover:shadow-md"
                >
                  <Image
                    width={100}
                    height={100}
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 rounded-lg bg-[#F8F5EF] object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-[#25221F]">{item.name}</h4>
                    <p className="mt-1 text-sm text-[#77716A]">
                      {formatPrice(item.price)} × {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold text-[#25221F]">
                    {formatPrice(item.subtotal)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="rounded-2xl border border-[#E8E1D6] bg-[linear-gradient(180deg,#F8F5EF_0%,#FFFFFF_100%)] p-5 shadow-inner">
            <h3 className="mb-4 font-semibold text-[#25221F]">
              Payment Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-[#77716A]">
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>

              <div className="flex justify-between text-[#77716A]">
                <span>Delivery Charge</span>
                <span>{formatPrice(order.deliveryCharge)}</span>
              </div>

              <div className="flex justify-between border-t border-[#E8E1D6] pt-3 text-base font-semibold text-[#25221F]">
                <span>Total</span>
                <span className="font-[var(--font-heading)] text-xl font-semibold text-[#B08D57]">{formatPrice(order.total)}</span>
              </div>

              <div className="flex justify-between pt-2 text-[#77716A]">
                <span>Payment Method</span>
                <span>{order.paymentMethod}</span>
              </div>

              <div className="flex justify-between text-[#77716A]">
                <span>Payment Status</span>
                <span>{order.paymentStatus}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E8E1D6] p-5">
          <button
            onClick={onClose}
            className="w-full rounded-full bg-[#25221F] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
          >
            Close Details
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function OrdersClient({ initialOrders, error }) {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Search and filter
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

  // Statistics
  const totalRevenue = orders
    .filter((order) => order.orderStatus !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "Pending",
  ).length;

  const completedOrders = orders.filter(
    (order) => order.orderStatus === "Delivered",
  ).length;

  // Update order status
  const handleStatusChange = async (orderId, newStatus) => {
    const result = await authClient.token();
    const token = result?.data?.token || result?.token;
    try {
      setUpdatingOrderId(orderId);

      const response = await fetch(`${API_URL}/api/order/${orderId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify({
          orderStatus: newStatus,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update order status.");
      }

      // Update local orders using the updated order from backend
      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? data.order || { ...order, orderStatus: newStatus }
            : order,
        ),
      );

      // Keep the modal in sync if this order is open
      setSelectedOrder((previousOrder) =>
        previousOrder?._id === orderId
          ? data.order || { ...previousOrder, orderStatus: newStatus }
          : previousOrder,
      );

      toast.success("Order status updated successfully!");
    } catch (error) {
      console.error("Update Order Error:", error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  if (error) {
    return (
      <div className="mx-auto mt-6 w-[calc(100%_-_2rem)] rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-medium text-red-600 shadow-sm">
        Failed to load orders. Please check your backend server and API URL.
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto w-[calc(100%_-_2rem)] space-y-5 py-6 md:py-8">
        {/* Header */}
        <Reveal>
        <div>
          <h1 className="font-heading text-4xl font-medium leading-tight text-[#25221F] md:text-5xl">Orders</h1>

          <p className="mt-3 text-sm leading-7 text-[#77716A]">
            Manage and track all customer orders from one place.
          </p>
        </div>
        </Reveal>

        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Orders"
            value={orders.length}
            icon={ShoppingBag}
            index={0}
          />

          <StatCard title="Pending Orders" value={pendingOrders} icon={Clock} index={1} />

          <StatCard
            title="Delivered Orders"
            value={completedOrders}
            icon={CheckCircle2}
            index={2}
          />

          <StatCard
            title="Order Value"
            value={formatPrice(totalRevenue)}
            icon={Truck}
            index={3}
          />
        </div>

        {/* Orders Table */}
        <Reveal>
        <div className="overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60">
          {/* Search and Filter */}
          <div className="flex flex-col gap-4 border-b border-[#E8E1D6] p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-[#25221F]">
                All Orders
              </h2>

              <p className="mt-1 text-sm text-[#77716A]">
                {filteredOrders.length} orders found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 shadow-inner transition-all hover:border-[#B08D57]/60 focus-within:border-[#B08D57] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#B08D57]/15">
                <Search size={18} className="shrink-0 text-[#A49D93]" />

                <input
                  type="text"
                  placeholder="Search orders..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm text-[#25221F] outline-none transition-all placeholder:text-[#A49D93] sm:w-52"
                />
              </div>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm text-[#25221F] shadow-inner outline-none transition-all hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15"
              >
                <option value="All">All Statuses</option>

                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          {filteredOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30">
                <ShoppingBag size={27} />
              </div>

              <h3 className="mt-5 font-heading text-2xl font-semibold text-[#25221F]">
                No orders found
              </h3>

              <p className="mt-1 text-sm text-[#77716A]">
                Try changing your search or status filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-200 text-left">
                <thead className="bg-[#F8F5EF] text-xs uppercase tracking-wider text-[#77716A]">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Order</th>
                    <th className="px-5 py-4 font-semibold">Customer</th>
                    <th className="px-5 py-4 font-semibold">Date</th>
                    <th className="px-5 py-4 font-semibold">Total</th>
                    <th className="px-5 py-4 font-semibold">Payment</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E8E1D6]">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order._id}
                      className="transition hover:bg-[#FAF8F4]"
                    >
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

                      <td className="whitespace-nowrap px-5 py-5 font-[var(--font-heading)] text-lg font-semibold text-[#25221F]">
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

                      {/* Status Dropdown */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2">
                          <select
                            value={order.orderStatus}
                            disabled={updatingOrderId === order._id}
                            onChange={(e) =>
                              handleStatusChange(order._id, e.target.value)
                            }
                            className={`cursor-pointer rounded-full border px-3 py-2 text-xs font-semibold shadow-sm outline-none transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
                              statusStyles[order.orderStatus] || ""
                            }`}
                          >
                            {statuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>

                          {updatingOrderId === order._id && (
                            <LoaderCircle
                              size={16}
                              className="animate-spin text-[#B08D57]"
                            />
                          )}
                        </div>
                      </td>

                      {/* View Details */}
                      <td className="px-5 py-5">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="flex items-center gap-2 rounded-full border border-[#E8E1D6] bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white"
                        >
                          <Eye size={15} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        </Reveal>
      </div>

      {/* Order Details Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </>
  );
}
