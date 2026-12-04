"use client";

import { MapPin, Package, Phone, Mail, X } from "lucide-react";
import Image from "next/image";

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

export default function ViewOrderModal({ order, isOpen, onOpenChange }) {
  if (!isOpen || !order) return null;

  const handleClose = () => onOpenChange(false);

  const orderStatus = order.orderStatus || "Pending";
  const orderNumber = order.orderNumber || order._id;
  const shippingAddress = order.shippingAddress;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={handleClose}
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
            <p className="mt-1 text-sm text-[#77716A]">{orderNumber}</p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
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
                {order.createdAt ? formatDate(order.createdAt) : "N/A"}
              </p>
            </div>

            <span
              className={`rounded-full border px-4 py-2 text-sm font-medium ${
                statusStyles[orderStatus] || ""
              }`}
            >
              {orderStatus}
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
              {typeof shippingAddress === "string" ? (
                shippingAddress
              ) : (
                <>
                  {shippingAddress?.address}
                  <br />
                  {shippingAddress?.area && `${shippingAddress.area}, `}
                  {shippingAddress?.city}
                  <br />
                  {shippingAddress?.postalCode}
                </>
              )}
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#25221F]">
              <Package size={18} className="text-[#B08D57]" />
              Ordered Products
            </h3>

            <div className="space-y-3">
              {order.items?.map((item, index) => {
                const itemPrice = Number(item.price || 0);
                const itemQuantity = Number(item.quantity || 0);
                const itemSubtotal =
                  item.subtotal ?? itemPrice * itemQuantity;

                return (
                  <div
                    key={`${item.productId ?? item._id ?? item.name}-${index}`}
                    className="flex items-center gap-4 rounded-xl border border-[#E8E1D6] p-3"
                  >
                    {item.image || item.imageUrl ? (
                      <Image
                        width={100}
                        height={100}
                        src={item.image || item.imageUrl}
                        alt={item.productName || item.name || "Perfume"}
                        className="h-16 w-16 rounded-lg bg-[#F8F5EF] object-cover"
                      />
                    ) : (
                      <div className="h-16 w-16 rounded-lg bg-[#F8F5EF]" />
                    )}

                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium text-[#25221F]">
                        {item.productName || item.name}
                      </h4>
                      <p className="mt-1 text-sm text-[#77716A]">
                        {formatPrice(item.price)} × {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold text-[#25221F]">
                      {formatPrice(itemSubtotal)}
                    </p>
                  </div>
                );
              })}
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
            type="button"
            onClick={handleClose}
            className="w-full rounded-xl bg-[#25221F] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#B08D57]"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
