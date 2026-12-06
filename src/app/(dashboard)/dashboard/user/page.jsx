"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

import UserDashboardStats from "@/components/dashboard/dashboardUser/UserDashboardStats";
import UserRecentOrders from "@/components/dashboard/dashboardUser/UserRecentOrders";
import Reveal from "@/components/motion/Reveal";
import MotionProvider from "@/components/motion/MotionProvider";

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
    <MotionProvider>
    <div className="mx-auto w-[calc(100%_-_2rem)] space-y-5 py-6 md:py-8">
      <Reveal>
      <div>
        <h1 className="font-heading text-4xl font-medium leading-tight text-[#25221F] md:text-5xl">
          My Dashboard
        </h1>

        <p className="mt-3 text-sm leading-7 text-[#77716A]">
          Welcome back! Here&apos;s an overview of your account.
        </p>
      </div>
      </Reveal>

      {error ? (
        <Reveal>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-medium text-red-600 shadow-sm">
          {error}
        </div>
        </Reveal>
      ) : (
        <>
          <UserDashboardStats orders={orders} loading={loading} />

          <UserRecentOrders orders={orders} loading={loading} />
        </>
      )}
    </div>
    </MotionProvider>
  );
}
