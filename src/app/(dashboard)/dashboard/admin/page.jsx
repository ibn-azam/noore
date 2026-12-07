
"use client";

import React, { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

import DashboardStats from "@/components/dashboard/dashboardAdmin/DashboardStats";
import EarningStatistics from "@/components/dashboard/dashboardAdmin/EarningStatistics";
import RecentOrders from "@/components/dashboard/dashboardAdmin/RecentOrders";
import Reveal from "@/components/motion/Reveal";
import MotionProvider from "@/components/motion/MotionProvider";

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
    <MotionProvider>
    <div className="mx-auto w-[calc(100%_-_2rem)] space-y-5 py-6 md:py-8">
      <Reveal>
      <h2 className="font-heading text-4xl font-medium leading-tight text-[#25221F] md:text-5xl">
        Overview
      </h2>
      </Reveal>

      {error ? (
        <Reveal>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-medium text-red-600 shadow-sm">
          {error}
        </div>
        </Reveal>
      ) : (
        <>
          <DashboardStats orders={orders} loading={loading} />

          <EarningStatistics orders={orders} loading={loading} />

          <RecentOrders orders={orders} loading={loading} />
        </>
      )}
    </div>
    </MotionProvider>
  );
}

export default AdminDashboard;
