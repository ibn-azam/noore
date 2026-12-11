
"use client";

import React from "react";
import { Wallet, ShoppingBag, Package, Users } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

function DashboardStats({
  orders = [],
  totalProducts = null,
  totalCustomers = null,
  loading = false,
}) {
  // Exclude cancelled orders from revenue
  const validOrders = orders.filter(
    (order) => order.orderStatus !== "Cancelled"
  );

  const totalRevenue = validOrders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  const totalOrders = orders.length;

  const stats = [
    {
      title: "Total Revenue",
      value: `৳ ${totalRevenue.toLocaleString("en-BD")}`,
      description: "Revenue excluding cancelled orders",
      icon: Wallet,
    },
    {
      title: "Total Orders",
      value: totalOrders.toLocaleString("en-BD"),
      description: "All customer orders",
      icon: ShoppingBag,
    },
    {
      title: "Total Products",
      value:
        totalProducts === null
          ? "—"
          : totalProducts.toLocaleString("en-BD"),
      description: "Perfumes in your collection",
      icon: Package,
    },
    {
      title: "Total Customers",
      value:
        totalCustomers === null
          ? "—"
          : totalCustomers.toLocaleString("en-BD"),
      description: "Registered customer accounts",
      icon: Users,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <Reveal key={stat.title} className="h-full" delay={index * 0.08}>
          <div
            className="group relative h-full overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-1 top-3 select-none font-body! text-6xl font-semibold italic leading-none text-[#B08D57]/10 transition-colors duration-300 group-hover:text-[#B08D57]/20">
              {index + 1}
            </span>

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                  {stat.title}
                </p>

                <h3 className="mt-3 font-body! text-3xl font-semibold tracking-tight text-[#25221F]">
                  {loading ? "..." : stat.value}
                </h3>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
                <Icon size={21} strokeWidth={1.7} />
              </div>
            </div>

            <p className="relative mt-4 text-xs text-[#99918A]">
              {stat.description}
            </p>
          </div>
          </Reveal>
        );
      })}
    </section>
  );
}

export default DashboardStats;
