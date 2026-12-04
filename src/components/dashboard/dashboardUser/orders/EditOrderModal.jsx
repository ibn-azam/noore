"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { MapPin, X } from "lucide-react";

const inputStyle =
  "w-full rounded-md border border-[#E8E1D6] bg-white px-4 py-3 text-sm text-[#25221F] outline-none transition placeholder:text-[#A49D93] focus:border-[#B08D57]";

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={handleClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
          {/* Modal Header */}
          <div className="sticky top-0 flex items-center justify-between border-b border-[#E8E1D6] bg-white p-5">
            <div>
              <h2 className="text-xl font-semibold text-[#25221F]">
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
              className="rounded-full bg-[#F8F5EF] p-2 text-[#25221F] transition hover:bg-[#E8E1D6] disabled:opacity-50"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-6 p-5">
            {/* Customer Information */}
            <div className="rounded-xl border border-[#E8E1D6] p-5">
              <h3 className="mb-4 font-semibold text-[#25221F]">
                Customer Information
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs text-[#77716A]">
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
                  <label className="mb-2 block text-xs text-[#77716A]">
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
            <div className="rounded-xl border border-[#E8E1D6] p-5">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#25221F]">
                <MapPin size={18} className="text-[#B08D57]" />
                Shipping Address
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs text-[#77716A]">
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
                  <label className="mb-2 block text-xs text-[#77716A]">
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
                  <label className="mb-2 block text-xs text-[#77716A]">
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
                  <label className="mb-2 block text-xs text-[#77716A]">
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
              className="w-full rounded-xl border border-[#E8E1D6] bg-white px-5 py-3 text-sm font-medium text-[#25221F] transition hover:bg-[#F8F5EF] disabled:opacity-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#25221F] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#B08D57] disabled:opacity-50 sm:w-auto"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
