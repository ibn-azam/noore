"use client";

import React from "react";
import { ShoppingBag, Clock, CircleCheck, Wallet } from "@gravity-ui/icons";
import Reveal from "@/components/motion/Reveal";

function UserDashboardStats({ orders = [], loading = false }) {
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "Pending",
  ).length;

  const completedOrders = orders.filter(
    (order) => order.orderStatus === "Delivered",
  ).length;

  const totalSpent = orders
    .filter((order) => order.orderStatus !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);

  const stats = [
    {
      title: "Total Orders",
      value: totalOrders,
      description: "All your purchases",
      icon: ShoppingBag,
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      description: "Waiting for confirmation",
      icon: Clock,
    },
    {
      title: "Completed Orders",
      value: completedOrders,
      description: "Successfully delivered",
      icon: CircleCheck,
    },
    {
      title: "Total Spent",
      value: `৳ ${totalSpent.toLocaleString("en-BD")}`,
      description: "Your total purchases",
      icon: Wallet,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <Reveal key={stat.title} className="h-full" delay={index * 0.08}>
          <div
            className="group relative h-full overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-1 top-3 select-none font-[var(--font-heading)] text-6xl font-semibold italic leading-none text-[#B08D57]/10 transition-colors duration-300 group-hover:text-[#B08D57]/20">
              {index + 1}
            </span>

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                  {stat.title}
                </p>

                <h3 className="mt-3 font-heading text-3xl font-semibold text-[#25221F]">
                  {loading ? "..." : stat.value}
                </h3>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
                <Icon width={23} height={23} />
              </div>
            </div>

            <p className="relative mt-4 text-xs text-[#99918A]">{stat.description}</p>
          </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export default UserDashboardStats;
