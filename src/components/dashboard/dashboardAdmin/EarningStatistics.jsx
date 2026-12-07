
"use client";

import React, { useMemo } from "react";
import Reveal from "@/components/motion/Reveal";

const months = [
  "Jan", "Feb", "Mar", "Apr",
  "May", "Jun", "Jul", "Aug",
  "Sep", "Oct", "Nov", "Dec",
];

function EarningStatistics({ orders = [], loading = false }) {
  const currentYear = new Date().getFullYear();

  const monthlyRevenue = useMemo(() => {
    const revenue = Array(12).fill(0);

    orders.forEach((order) => {
      if (order.orderStatus === "Cancelled") return;

      const date = new Date(order.createdAt);

      if (date.getFullYear() !== currentYear) return;

      const monthIndex = date.getMonth();

      revenue[monthIndex] += Number(order.total || 0);
    });

    return months.map((month, index) => ({
      month,
      revenue: revenue[index],
    }));
  }, [orders, currentYear]);

  const maxRevenue = Math.max(
    ...monthlyRevenue.map((item) => item.revenue),
    1
  );

  const formatCurrency = (amount) =>
    `৳ ${amount.toLocaleString("en-BD")}`;

  return (
    <Reveal>
    <div className="rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60 sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-heading text-2xl font-semibold text-[#25221F]">
            Revenue Overview
          </h3>

          <p className="mt-1 text-sm text-[#77716A]">
            Monthly revenue performance for {currentYear}.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#77716A]">
          <span className="size-2.5 rounded-full bg-[#B08D57]" />
          Revenue
        </div>
      </div>

      <div className="mt-8">
        <div className="flex h-64 items-end justify-between gap-2 border-b border-l border-[#E8E1D6] px-2 sm:gap-4 sm:px-4">
          {monthlyRevenue.map((item) => {
            const height =
              item.revenue > 0
                ? (item.revenue / maxRevenue) * 100
                : 0;

            return (
              <div
                key={item.month}
                className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="relative flex h-full w-full items-end justify-center">
                  <div
                    title={`${item.month}: ${formatCurrency(item.revenue)}`}
                    style={{ height: `${height}%` }}
                    className="w-full max-w-9 rounded-t-lg bg-[#B08D57]/75 transition-all duration-300 group-hover:bg-[#25221F]"
                  />
                </div>

                <span className="pb-2 text-[10px] text-[#77716A] sm:text-xs">
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex justify-between text-xs text-[#A49D93]">
          <span>
            {loading ? "Loading revenue..." : "Monthly performance"}
          </span>

          <span>Revenue in BDT (৳)</span>
        </div>
      </div>
    </div>
    </Reveal>
  );
}

export default EarningStatistics;
