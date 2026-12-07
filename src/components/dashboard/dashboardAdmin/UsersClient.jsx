"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Search, Users, RefreshCw } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import Reveal from "@/components/motion/Reveal";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function UsersClient() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await authClient.token();
      const token = result?.data?.token || result?.token;

      if (!token) {
        throw new Error("Authentication token not found.");
      }

      const response = await fetch(`${API_URL}/api/users`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch users.");
      }

      setUsers(data.users || []);
    } catch (error) {
      console.error("Users Fetch Error:", error);
      setError(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => fetchUsers());
    return () => cancelAnimationFrame(frame);
  }, []);

  const filteredUsers = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    if (!searchValue) return users;

    return users.filter(
      (user) =>
        user.name?.toLowerCase().includes(searchValue) ||
        user.email?.toLowerCase().includes(searchValue) ||
        user.role?.toLowerCase().includes(searchValue),
    );
  }, [users, search]);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="space-y-5">
      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Reveal className="h-full">
          <div className="group relative h-full overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)]">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1 top-3 select-none font-body! text-6xl font-semibold italic leading-none text-[#B08D57]/10 transition-colors duration-300 group-hover:text-[#B08D57]/20"
            >
              1
            </span>

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                  Total Users
                </p>
                <h3 className="mt-3 font-body! text-3xl font-semibold text-[#25221F]">
                  {loading ? "..." : users.length}
                </h3>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
                <Users size={23} />
              </div>
            </div>

            <p className="relative mt-4 text-xs text-[#99918A]">
              All registered users
            </p>
          </div>
        </Reveal>
      </div>

      {/* Users Table */}
      <Reveal>
        <div className="overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E8E1D6] p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-[#25221F]">
                All Users
              </h2>
              <p className="mt-1 text-sm text-[#77716A]">
                Manage and view your registered customers.
              </p>
            </div>

            <button
              onClick={fetchUsers}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25221F]/20 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white disabled:opacity-50"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>

          {/* Search */}
          <div className="border-b border-[#E8E1D6] p-5">
            <div className="relative max-w-md">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49D93]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email or role..."
                className="w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 py-3.5 pl-11 pr-4 text-sm text-[#25221F] shadow-inner outline-none transition-all placeholder:text-[#A49D93] hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="bg-[#FDFBF7] text-xs uppercase tracking-wider text-[#77716A]">
                  <th className="px-5 py-4 font-semibold">User</th>
                  <th className="px-5 py-4 font-semibold">Email</th>
                  <th className="px-5 py-4 font-semibold">Role</th>
                  <th className="px-5 py-4 font-semibold">Email Verified</th>
                  <th className="px-5 py-4 font-semibold">Joined Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0EBE3]">
                {loading ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-12 text-center text-sm text-[#77716A]"
                    >
                      Loading users...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="5" className="px-5 py-12 text-center">
                      <p className="text-sm text-red-600">{error}</p>
                      <button
                        onClick={fetchUsers}
                        className="mt-4 rounded-full border border-[#25221F]/20 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white"
                      >
                        Try again
                      </button>
                    </td>
                  </tr>
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-12 text-center text-sm text-[#77716A]"
                    >
                      {search ? "No matching users found." : "No users found."}
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="transition-colors hover:bg-[#FDFBF7]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-sm font-semibold text-white shadow-md shadow-[#B08D57]/25">
                            {user.image ? (
                              <Image
                                src={user.image}
                                alt={user.name || "User"}
                                fill
                                sizes="40px"
                                className="object-cover"
                                unoptimized
                              />
                            ) : (
                              user.name?.charAt(0)?.toUpperCase() || "U"
                            )}
                          </div>

                          <span className="text-sm font-semibold text-[#25221F]">
                            {user.name || "Unnamed User"}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-[#77716A]">
                        {user.email || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm ring-1 ring-black/5 ${
                            user.role === "admin"
                              ? "bg-[#F8F0E3] text-[#A0783E]"
                              : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {user.role || "user"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm ring-1 ring-black/5 ${
                            user.emailVerified
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {user.emailVerified ? "Verified" : "Not verified"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-[#77716A]">
                        {formatDate(user.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          {!loading && !error && (
            <div className="border-t border-[#E8E1D6] px-5 py-4">
              <p className="text-xs text-[#77716A]">
                Showing {filteredUsers.length} of {users.length} users
              </p>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
