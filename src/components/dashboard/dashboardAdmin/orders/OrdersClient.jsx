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

function OrderDetailsModal({ order, onClose }) {
  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E8E1D6] bg-white p-5">
          <div>
            <h2 className="text-xl font-semibold text-[#25221F]">
              Order Details
            </h2>
            <p className="mt-1 text-sm text-[#77716A]">{order.orderNumber}</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-[#F8F5EF] p-2 text-[#25221F] transition hover:bg-[#E8E1D6]"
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
          <div className="rounded-xl border border-[#E8E1D6] p-5">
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
          <div className="rounded-xl border border-[#E8E1D6] p-5">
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
                  className="flex items-center gap-4 rounded-xl border border-[#E8E1D6] p-3"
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
          <div className="rounded-xl bg-[#F8F5EF] p-5">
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
                <span>{formatPrice(order.total)}</span>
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
            className="w-full rounded-xl bg-[#25221F] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#B08D57]"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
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
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        Failed to load orders. Please check your backend server and API URL.
      </div>
    );
  }

  return (
    <>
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
              <h2 className="text-lg font-semibold text-[#25221F]">
                All Orders
              </h2>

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
            <div className="flex flex-col items-center justify-center  py-16 text-center">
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
              <table className="w-full min-w-200 text-left">
                <thead className="bg-[#F8F5EF] text-xs uppercase tracking-wider text-[#77716A]">
                  <tr>
                    <th className="px-5 py-4 font-medium">Order</th>
                    <th className="px-5 py-4 font-medium">Customer</th>
                    <th className="px-5 py-4 font-medium">Date</th>
                    <th className="px-5 py-4 font-medium">Total</th>
                    <th className="px-5 py-4 font-medium">Payment</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 font-medium">Actions</th>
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

                      {/* Status Dropdown */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2">
                          <select
                            value={order.orderStatus}
                            disabled={updatingOrderId === order._id}
                            onChange={(e) =>
                              handleStatusChange(order._id, e.target.value)
                            }
                            className={`rounded-full border px-3 py-2 text-xs font-medium outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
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
                          className="flex items-center gap-2 rounded-lg border border-[#E8E1D6] px-3 py-2 text-xs font-medium text-[#25221F] transition hover:border-[#B08D57] hover:text-[#B08D57]"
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
      </div>

      {/* Order Details Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </>
  );
}
