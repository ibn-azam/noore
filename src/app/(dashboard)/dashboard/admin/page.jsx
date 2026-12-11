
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
  const [totalProducts, setTotalProducts] = useState(null);
  const [totalCustomers, setTotalCustomers] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await authClient.token();
        const token = result?.data?.token || result?.token;

        if (!token) {
          throw new Error("Authentication token not found.");
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [ordersResponse, productsResponse, usersResponse] =
          await Promise.all([
            fetch(`${API_URL}/api/order`, {
              method: "GET",
              headers,
              cache: "no-store",
            }),
            fetch(`${API_URL}/api/perfume`, {
              method: "GET",
              headers,
              cache: "no-store",
            }).catch(() => null),
            fetch(`${API_URL}/api/users`, {
              method: "GET",
              headers,
              cache: "no-store",
            }).catch(() => null),
          ]);

        const ordersData = await ordersResponse.json();

        if (!ordersResponse.ok || !ordersData.success) {
          throw new Error(ordersData.message || "Failed to fetch orders.");
        }

        setOrders(ordersData.orders || []);

        // Products/customers are secondary stats: show "—" rather than
        // failing the whole dashboard if either request fails.
        if (productsResponse?.ok) {
          const productsData = await productsResponse.json();
          setTotalProducts((productsData.perfumes || []).length);
        }

        if (usersResponse?.ok) {
          const usersData = await usersResponse.json();
          const allUsers = usersData.users || [];

          // Exclude admin accounts so "Total Customers" counts only
          // registered customers (same list shown on the Users page).
          setTotalCustomers(
            allUsers.filter((user) => user.role !== "admin").length,
          );
        }
      } catch (error) {
        console.error("Admin Dashboard Error:", error);
        setError(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    const frame = requestAnimationFrame(() => fetchStats());
    return () => cancelAnimationFrame(frame);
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
          <DashboardStats
            orders={orders}
            totalProducts={totalProducts}
            totalCustomers={totalCustomers}
            loading={loading}
          />

          <EarningStatistics orders={orders} loading={loading} />

          <RecentOrders orders={orders} loading={loading} />
        </>
      )}
    </div>
    </MotionProvider>
  );
}

export default AdminDashboard;
