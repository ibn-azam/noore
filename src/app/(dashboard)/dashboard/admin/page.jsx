
"use client";

import React, { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

import DashboardStats from "@/components/dashboard/dashboardAdmin/DashboardStats";
import EarningStatistics from "@/components/dashboard/dashboardAdmin/EarningStatistics";
import RecentOrders from "@/components/dashboard/dashboardAdmin/RecentOrders";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function AdminDashboard() {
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

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch orders.");
        }

        setOrders(data.orders || []);
      } catch (error) {
        console.error("Admin Dashboard Error:", error);
        setError(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="my-4 mx-auto w-[calc(100%_-_2rem)] space-y-4">
      <h2 className="text-2xl font-semibold text-[#25221F]">
        Overview
      </h2>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      ) : (
        <>
          <DashboardStats orders={orders} loading={loading} />

          <EarningStatistics orders={orders} loading={loading} />

          <RecentOrders orders={orders} loading={loading} />
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
