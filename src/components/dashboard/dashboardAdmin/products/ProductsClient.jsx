"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DeletePerfumeModal from "./DeletePerfumeModal";
import {
  Plus,
  Search,
  SlidersHorizontal,
  Pencil,
  Trash2,
  Eye,
  Package,
  CircleCheck,
  PackageX,
} from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { toast } from "sonner";

function ProductsClient({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [stockFilter, setStockFilter] = useState("All");

  const [deleteId, setDeleteId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const categories = [
    "All Categories",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name?.toLowerCase().includes(search.toLowerCase()) ||
      product.category?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All Categories" || product.category === category;

    const matchesStock =
      stockFilter === "All" ||
      (stockFilter === "In Stock" && product.stock > 0) ||
      (stockFilter === "Out of Stock" && product.stock === 0);

    return matchesSearch && matchesCategory && matchesStock;
  });

  const handleDelete = (id) => {
    setDeleteError("");
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      setIsDeleting(true);
      setDeleteError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/perfume/${deleteId}`,
        {
          method: "DELETE",
        },
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to delete perfume!");
        setDeleteError(result.message || "Failed to delete perfume!");
        return;
      }

      setProducts((prev) => prev.filter((product) => product._id !== deleteId));

      setDeleteId(null);
      toast.success(result.message || "Perfume deleted successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while deleting the perfume.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="mx-auto w-[calc(100%_-_2rem)] space-y-5 py-6 md:py-8">
      {/* Page Header */}
      <Reveal>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-4xl font-medium leading-tight text-[#25221F] md:text-5xl">
            Products
          </h1>
          <p className="mt-3 text-sm leading-7 text-[#77716A]">
            Manage your perfume collection and inventory.
          </p>
        </div>

        <Link
          href="/dashboard/admin/add-products"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25221F] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
        >
          <Plus size={17} />
          Add New Product
        </Link>
      </div>
      </Reveal>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Reveal className="h-full" delay={0}>
        <div className="group relative h-full overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)]">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-1 top-3 select-none font-body! text-6xl font-semibold italic leading-none text-[#B08D57]/10 transition-colors duration-300 group-hover:text-[#B08D57]/20">
            1
          </span>
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">Total Products</p>
              <h3 className="mt-3 font-body! text-3xl font-semibold text-[#25221F]">
                {products.length}
              </h3>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
              <Package size={21} />
            </div>
          </div>
          <p className="relative mt-4 text-xs text-[#99918A]">
            Products in your collection
          </p>
        </div>
        </Reveal>

        <Reveal className="h-full" delay={0.08}>
        <div className="group relative h-full overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)]">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-1 top-3 select-none font-body! text-6xl font-semibold italic leading-none text-[#B08D57]/10 transition-colors duration-300 group-hover:text-[#B08D57]/20">
            2
          </span>
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">Available Products</p>
              <h3 className="mt-3 font-body! text-3xl font-semibold text-[#25221F]">
                {products.filter((product) => product.stock > 0).length}
              </h3>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
              <CircleCheck size={21} />
            </div>
          </div>
          <p className="relative mt-4 text-xs text-[#99918A]">
            Currently available for sale
          </p>
        </div>
        </Reveal>

        <Reveal className="h-full" delay={0.16}>
        <div className="group relative h-full overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)]">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-1 top-3 select-none font-body! text-6xl font-semibold italic leading-none text-[#B08D57]/10 transition-colors duration-300 group-hover:text-[#B08D57]/20">
            3
          </span>
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">Out of Stock</p>
              <h3 className="mt-3 font-body! text-3xl font-semibold text-[#25221F]">
                {products.filter((product) => product.stock === 0).length}
              </h3>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
              <PackageX size={21} />
            </div>
          </div>
          <p className="relative mt-4 text-xs text-[#99918A]">
            Products needing restock
          </p>
        </div>
        </Reveal>
      </div>

      {/* Products Table */}
      <Reveal>
      <div className="overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60">
        {/* Filters */}
        <div className="flex flex-col gap-4 border-b border-[#E8E1D6] p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-[#25221F]">
              All Products
            </h2>
            <p className="mt-1 text-sm text-[#77716A]">
              {filteredProducts.length} products found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49D93]"
              />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 py-3.5 pl-11 pr-4 text-sm text-[#25221F] shadow-inner outline-none transition-all placeholder:text-[#A49D93] hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15 sm:w-56"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm text-[#25221F] shadow-inner outline-none transition-all hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm text-[#25221F] shadow-inner outline-none transition-all hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15"
            >
              <option value="All">All Stock</option>
              <option value="In Stock">In Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead>
              <tr className="bg-[#FDFBF7] text-xs uppercase tracking-wider text-[#77716A]">
                <th className="px-5 py-4 font-semibold">Product</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Stock</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F0EBE3]">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="transition-colors hover:bg-[#FDFBF7]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-[#F8F5EF]">
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={50}
                            height={50}
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <span className="text-sm font-semibold text-[#25221F]">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#77716A]">
                      {product.category}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-[var(--font-heading)] text-lg font-semibold text-[#25221F]">
                      ৳ {product.price.toLocaleString("en-BD")}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#55504A]">
                      {product.stock} units
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm ring-1 ring-black/5 ${
                          product.stock > 0
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {product.stock > 0 ? "Active" : "Out of Stock"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/dashboard/admin/products/${product._id}`}
                          aria-label={`View ${product.name}`}
                          className="rounded-full p-2.5 text-[#77716A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:text-white hover:shadow-md"
                        >
                          <Eye size={17} />
                        </Link>

                        <Link
                          href={`/dashboard/admin/products/${product._id}`}
                          aria-label={`Edit ${product.name}`}
                          className="rounded-full p-2.5 text-[#77716A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:text-white hover:shadow-md"
                        >
                          <Pencil size={17} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleDelete(product._id)}
                          aria-label={`Delete ${product.name}`}
                          className="rounded-full p-2.5 text-[#A49D93] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-50 hover:text-red-600 hover:shadow-md"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-14 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30">
                      <Package size={26} />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-[#25221F]">
                      No products found
                    </p>
                    <p className="mt-1 text-xs text-[#A49D93]">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      </Reveal>
      <DeletePerfumeModal
        isOpen={Boolean(deleteId)}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            setDeleteId(null);
            setDeleteError("");
          }
        }}
        onConfirm={confirmDelete}
        isDeleting={isDeleting}
        error={deleteError}
      />
    </section>
  );
}

export default ProductsClient;
