"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { MapPin, X } from "lucide-react";
import { motion } from "motion/react";

const inputStyle =
  "w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm text-[#25221F] shadow-inner outline-none transition-all placeholder:text-[#A49D93] hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15";

const emptyShippingAddress = {
  address: "",
  area: "",
  city: "",
  postalCode: "",
};

function getInitialFormData(order) {
  const shippingAddress = order?.shippingAddress;

  return {
    name: order?.customer?.name || "",
    phone: order?.customer?.phone || "",
    shippingAddress:
      typeof shippingAddress === "string"
        ? { ...emptyShippingAddress, address: shippingAddress }
        : {
            address: shippingAddress?.address || "",
            area: shippingAddress?.area || "",
            city: shippingAddress?.city || "",
            postalCode: shippingAddress?.postalCode || "",
          },
  };
}

export default function EditOrderModal({
  order,
  isOpen,
  onOpenChange,
  onUpdated,
}) {
  if (!isOpen || !order) return null;

  return (
    <EditOrderForm
      key={order._id}
      order={order}
      onOpenChange={onOpenChange}
      onUpdated={onUpdated}
    />
  );
}

function EditOrderForm({ order, onOpenChange, onUpdated }) {
  const [formData, setFormData] = useState(() => getInitialFormData(order));

  const [saving, setSaving] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddressChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      shippingAddress: {
        ...prev.shippingAddress,
        [field]: value,
      },
    }));
  };

  const handleClose = () => {
    if (saving) return;
    onOpenChange(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const address = formData.shippingAddress.address.trim();
    const area = formData.shippingAddress.area.trim();
    const city = formData.shippingAddress.city.trim();
    const postalCode = formData.shippingAddress.postalCode.trim();

    if (!name || !phone || !address || !city) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      setSaving(true);

      const result = await authClient.token();
      const token = result?.data?.token || result?.token;

      if (!token) {
        throw new Error("Authentication token not found.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/order/${order._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            customer: {
              name,
              phone,
            },
            shippingAddress: {
              address,
              area,
              city,
              postalCode,
            },
          }),
        }
      );
      

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update order.");
      }

      toast.success("Order updated successfully!");

      onUpdated(data.order);
      onOpenChange(false);
    } catch (error) {
      console.error("Update order error:", error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#25221F]/50 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] bg-white shadow-[0_30px_70px_rgba(37,34,31,0.25)] ring-1 ring-black/5"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
          {/* Modal Header */}
          <div className="sticky top-0 flex items-center justify-between border-b border-[#E8E1D6] bg-white p-5">
            <div>
              <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-[#25221F]">
                Edit Order
              </h2>
              <p className="mt-1 text-sm text-[#77716A]">
                Update your delivery information.
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              disabled={saving}
              aria-label="Close"
              className="rounded-full bg-[#F8F5EF] p-2 text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:text-white disabled:opacity-50"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-6 p-5">
            {/* Customer Information */}
            <div className="rounded-2xl border border-[#E8E1D6] bg-[#FDFBF7] p-5 shadow-sm">
              <h3 className="mb-4 font-semibold text-[#25221F]">
                Customer Information
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                    Customer Name *
                  </label>

                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Enter your name"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="Enter your phone number"
                    className={inputStyle}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="rounded-2xl border border-[#E8E1D6] bg-[#FDFBF7] p-5 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#25221F]">
                <MapPin size={18} className="text-[#B08D57]" />
                Shipping Address
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                    Full Address *
                  </label>

                  <textarea
                    value={formData.shippingAddress.address}
                    onChange={(e) =>
                      handleAddressChange("address", e.target.value)
                    }
                    placeholder="House number, road number, building..."
                    rows={3}
                    className={`${inputStyle} resize-none`}
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                    Area / Neighborhood
                  </label>

                  <input
                    type="text"
                    value={formData.shippingAddress.area}
                    onChange={(e) =>
                      handleAddressChange("area", e.target.value)
                    }
                    placeholder="Enter your area"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                    City *
                  </label>

                  <input
                    type="text"
                    value={formData.shippingAddress.city}
                    onChange={(e) =>
                      handleAddressChange("city", e.target.value)
                    }
                    placeholder="Enter your city"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                    Postal Code
                  </label>

                  <input
                    type="text"
                    value={formData.shippingAddress.postalCode}
                    onChange={(e) =>
                      handleAddressChange("postalCode", e.target.value)
                    }
                    placeholder="Postal code"
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex flex-col-reverse gap-2 border-t border-[#E8E1D6] p-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClose}
              disabled={saving}
              className="w-full rounded-full border border-[#25221F]/20 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white disabled:opacity-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-full bg-[#25221F] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30 disabled:opacity-50 sm:w-auto"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
