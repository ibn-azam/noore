"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

import UserDashboardStats from "@/components/dashboard/dashboardUser/UserDashboardStats";
import UserRecentOrders from "@/components/dashboard/dashboardUser/UserRecentOrders";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function UserDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await authClient.token();
        const token = result?.data?.token || result?.token;

        if (!token) {
          throw new Error("Authentication token not found.");
        }

        const response = await fetch(`${API_URL}/api/order`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        const data = await response.json();
        console.log(data);
        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch orders.");
        }

        setOrders(data.orders || []);
      } catch (error) {
        console.error("Dashboard Error:", error);
        setError(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="my-4 mx-auto w-[calc(100%_-_2rem)] space-y-4">
      <div>
        <h1 className="font-heading text-3xl font-semibold text-[#25221F]">
          My Dashboard
        </h1>

        <p className="mt-2 text-sm text-[#77716A]">
          Welcome back! Here&apos;s an overview of your account.
        </p>
      </div>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      ) : (
        <>
          <UserDashboardStats orders={orders} loading={loading} />

          <UserRecentOrders orders={orders} loading={loading} />
        </>
      )}
    </div>
  );
}
