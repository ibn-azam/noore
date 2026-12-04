
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { authClient } from "@/lib/auth-client";
import EditOrderModal from "@/components/dashboard/dashboardUser/orders/EditOrderModal";
import ViewOrderModal from "@/components/dashboard/dashboardUser/orders/ViewOrderModal";

import {
  Magnifier,
  ShoppingBag,
  Clock,
  CircleCheck,
} from "@gravity-ui/icons";

function UserOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Orders");

  // Edit order modal states
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // View order modal states
  const [viewingOrder, setViewingOrder] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const statuses = [
    "All Orders",
    "Pending",
    "Confirmed",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  // Fetch orders directly from Express API
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await authClient.token();
        const token = result?.data?.token || result?.token;


        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/order`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch orders.");
        }

        setOrders(Array.isArray(data.orders) ? data.orders : []);
      } catch (err) {
        console.error("Fetch orders error:", err);
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Update order in the existing list after successful edit
  const handleOrderUpdated = (updatedOrder) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order._id === updatedOrder._id ? updatedOrder : order
      )
    );

    setSelectedOrder(updatedOrder);
  };

  // Open edit modal
  const handleEditOrder = (order) => {
    if (order.orderStatus !== "Pending") return;

    setSelectedOrder(order);
    setIsEditModalOpen(true);
  };

  // Search and filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const orderId = String(order._id || "").toLowerCase();

      const productNames = (order.items || [])
        .map((item) => item.productName || item.name || "")
        .join(" ")
        .toLowerCase();

      const searchValue = search.toLowerCase();

      const matchesSearch =
        orderId.includes(searchValue) ||
        productNames.includes(searchValue);

      const matchesStatus =
        selectedStatus === "All Orders" ||
        order.orderStatus === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, selectedStatus]);

  // Statistics
  const totalOrders = orders.length;

  const inProgressOrders = orders.filter((order) =>
    ["Pending", "Confirmed", "Processing", "Shipped"].includes(
      order.orderStatus
    )
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "Delivered"
  ).length;

  const statusStyles = {
    Delivered: "bg-green-50 text-green-700",
    Processing: "bg-blue-50 text-blue-700",
    Confirmed: "bg-blue-50 text-blue-700",
    Shipped: "bg-purple-50 text-purple-700",
    Pending: "bg-amber-50 text-amber-700",
    Cancelled: "bg-red-50 text-red-700",
  };

  return (
    <div className="my-4 mx-auto w-[calc(100%_-_2rem)] space-y-4">
      {/* Page Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D57]">
          My Account
        </p>

        <h1 className="mt-2 font-heading text-3xl font-semibold text-[#25221F] sm:text-4xl">
          My Orders
        </h1>

        <p className="mt-2 text-sm text-[#77716A]">
          View and manage all your perfume purchases.
        </p>
      </div>

      {/* Order Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: "Total Orders",
            value: totalOrders,
            icon: ShoppingBag,
          },
          {
            title: "In Progress",
            value: inProgressOrders,
            icon: Clock,
          },
          {
            title: "Delivered",
            value: deliveredOrders,
            icon: CircleCheck,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="flex items-center justify-between rounded-2xl border border-[#E8E1D6] bg-white p-5"
            >
              <div>
                <p className="text-sm text-[#77716A]">{stat.title}</p>

                <h3 className="mt-2 font-heading text-3xl font-semibold text-[#25221F]">
                  {stat.value}
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F5EF] text-[#B08D57]">
                <Icon width={23} height={23} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Orders Container */}
      <div className="overflow-hidden rounded-2xl border border-[#E8E1D6] bg-white">
        {/* Search and Filters */}
        <div className="space-y-5 border-b border-[#E8E1D6] p-5">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-[#25221F]">
              Order History
            </h2>

            <p className="mt-1 text-sm text-[#77716A]">
              Find and track your previous orders.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Magnifier
                width={18}
                height={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#99918A]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search order ID or product..."
                className="w-full rounded-xl border border-[#E8E1D6] bg-[#FDFBF7] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#B08D57]"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
                    selectedStatus === status
                      ? "bg-[#25221F] text-white"
                      : "border border-[#E8E1D6] text-[#77716A] hover:border-[#B08D57] hover:text-[#B08D57]"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E8E1D6] border-t-[#B08D57]" />

            <p className="mt-4 text-sm text-[#77716A]">
              Loading your orders...
            </p>
          </div>
        ) : error ? (
          /* Error */
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <h3 className="font-heading text-2xl font-semibold text-[#25221F]">
              Unable to load orders
            </h3>

            <p className="mt-2 text-sm text-red-600">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-[#25221F] px-5 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        ) : filteredOrders.length > 0 ? (
          /* Orders List */
          <div className="divide-y divide-[#E8E1D6]">
            {filteredOrders.map((order) => {
              const firstItem = order.items?.[0];

              const productName =
                firstItem?.productName || firstItem?.name || "Perfume";

              const productImage =
                firstItem?.image ||
                firstItem?.imageUrl ||
                "/placeholder.png";

              const quantity = (order.items || []).reduce(
                (total, item) => total + Number(item.quantity || 0),
                0
              );

              const orderStatus = order.orderStatus || "Pending";

              return (
                <div
                  key={order._id}
                  className="flex flex-col gap-5 p-5 transition hover:bg-[#FDFBF7] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <Image
                      width={100}
                      height={100}
                      src={productImage}
                      alt={productName}
                      className="h-20 w-20 rounded-xl border border-[#E8E1D6] bg-[#F8F5EF] object-cover"
                    />

                    <div>
                      <h3 className="font-medium text-[#25221F]">
                        {productName}

                        {(order.items?.length || 0) > 1 && (
                          <span className="ml-2 text-xs text-[#99918A]">
                            +{order.items.length - 1} more
                          </span>
                        )}
                      </h3>

                      <p className="mt-1 text-xs text-[#77716A]">
                        Order #{order._id}
                      </p>

                      <p className="mt-1 text-xs text-[#99918A]">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString(
                              "en-BD"
                            )
                          : "Date unavailable"}
                      </p>

                      <p className="mt-1 text-xs text-[#99918A]">
                        {quantity} {quantity === 1 ? "item" : "items"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                    <div>
                      <p className="text-xs text-[#99918A]">
                        Total Amount
                      </p>

                      <p className="mt-1 font-semibold text-[#25221F]">
                        ৳{Number(order.total || 0).toLocaleString("en-BD")}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                        statusStyles[orderStatus] ||
                        "bg-gray-50 text-gray-700"
                      }`}
                    >
                      {orderStatus}
                    </span>

                    {orderStatus === "Pending" && (
                      <button
                        onClick={() => handleEditOrder(order)}
                        className="rounded-lg bg-[#B08D57] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#967447]"
                      >
                        Edit Order
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setViewingOrder(order);
                        setIsViewModalOpen(true);
                      }}
                      className="rounded-lg border border-[#E8E1D6] px-4 py-2 text-xs font-semibold text-[#25221F] transition hover:border-[#B08D57] hover:text-[#B08D57]"
                    >
                      View Order
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F5EF] text-[#B08D57]">
              {search ? (
                <Magnifier width={27} height={27} />
              ) : (
                <ShoppingBag width={27} height={27} />
              )}
            </div>

            <h3 className="mt-5 font-heading text-2xl font-semibold text-[#25221F]">
              {orders.length === 0 ? "No orders yet" : "No orders found"}
            </h3>

            <p className="mt-2 text-sm text-[#77716A]">
              {orders.length === 0
                ? "Your perfume orders will appear here."
                : "Try changing your search or order status filter."}
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedStatus("All Orders");
              }}
              className="mt-5 text-sm font-semibold text-[#B08D57] hover:text-[#25221F]"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Continue Shopping */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#F8F5EF] p-6 sm:flex-row">
        <div>
          <h3 className="font-heading text-xl font-semibold text-[#25221F]">
            Discover Your Next Signature Scent
          </h3>

          <p className="mt-1 text-sm text-[#77716A]">
            Explore our exclusive fragrance collection.
          </p>
        </div>

        <Link
          href="/collection"
          className="btn-primary whitespace-nowrap px-6 py-3"
        >
          Explore Collection
        </Link>
      </div>

      {/* Separate Edit Order Modal */}
      <EditOrderModal
        order={selectedOrder}
        isOpen={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        onUpdated={handleOrderUpdated}
      />

      {/* View Order Modal */}
      <ViewOrderModal
        order={viewingOrder}
        isOpen={isViewModalOpen}
        onOpenChange={setIsViewModalOpen}
      />
    </div>
  );
}

export default UserOrdersPage;
