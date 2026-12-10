"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Star,
  Trash2,
  MessageSquare,
  Users,
  Search,
  RefreshCw,
  BadgeCheck,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import Reveal from "@/components/motion/Reveal";
import DeleteReviewModal from "./DeleteReviewModal";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function StatCard({ title, value, caption, icon: Icon, index }) {
  return (
    <Reveal className="h-full" delay={index * 0.08}>
      <div className="group relative h-full overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B08D57]/50 hover:shadow-[0_24px_50px_rgba(37,34,31,0.12)]">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#B08D57] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 top-3 select-none font-body! text-6xl font-semibold italic leading-none text-[#B08D57]/10 transition-colors duration-300 group-hover:text-[#B08D57]/20"
        >
          {index + 1}
        </span>

        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
              {title}
            </p>
            <h3 className="mt-3 font-body! text-3xl font-semibold text-[#25221F]">
              {value}
            </h3>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30 transition-transform duration-300 group-hover:scale-105">
            <Icon size={21} />
          </div>
        </div>

        <p className="relative mt-4 text-xs text-[#99918A]">{caption}</p>
      </div>
    </Reveal>
  );
}

function Stars({ rating }) {
  return (
    <span
      className="flex gap-0.5 text-[#B08D57]"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          fill={star <= rating ? "currentColor" : "none"}
          className={star <= rating ? "" : "text-[#D6D0C7]"}
        />
      ))}
    </span>
  );
}

export default function ReviewsClient() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");

  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const getToken = async () => {
    const result = await authClient.token();
    return result?.data?.token || result?.token;
  };

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = await getToken();

      const response = await fetch(`${API_URL}/api/admin/reviews`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch reviews");
      }

      setReviews(data.reviews || []);
    } catch (error) {
      console.error("Reviews Fetch Error:", error);
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => fetchReviews());
    return () => cancelAnimationFrame(frame);
  }, [fetchReviews]);

  const handleDelete = (review) => {
    setDeleteError("");
    setReviewToDelete(review);
  };

  const confirmDelete = async () => {
    if (!reviewToDelete) return;

    const reviewId = reviewToDelete._id;

    try {
      setIsDeleting(true);
      setDeleteError("");

      const token = await getToken();

      const response = await fetch(`${API_URL}/api/reviews/${reviewId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Failed to delete review");
        setDeleteError(data.message || "Failed to delete review");
        return;
      }

      setReviews((previous) =>
        previous.filter((review) => review._id !== reviewId),
      );

      setReviewToDelete(null);
      toast.success("Review deleted successfully");
    } catch (error) {
      console.error("Delete Review Error:", error);
      toast.error(error.message || "Failed to delete review");
      setDeleteError(error.message || "Failed to delete review");
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredReviews = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return reviews.filter((review) => {
      const matchesSearch =
        !searchValue ||
        review.userName?.toLowerCase().includes(searchValue) ||
        review.productName?.toLowerCase().includes(searchValue) ||
        review.comment?.toLowerCase().includes(searchValue);

      const matchesRating =
        ratingFilter === "all" || review.rating === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [reviews, search, ratingFilter]);

  const averageRating = reviews.length
    ? (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : "0.0";

  const verifiedReviews = reviews.filter(
    (review) => review.verifiedPurchase,
  ).length;

  return (
    <section className="space-y-5">
      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Reviews"
          value={loading ? "..." : reviews.length}
          caption="Reviews across all products"
          icon={MessageSquare}
          index={0}
        />

        <StatCard
          title="Average Rating"
          value={loading ? "..." : averageRating}
          caption="Out of 5 stars"
          icon={Star}
          index={1}
        />

        <StatCard
          title="Verified Reviews"
          value={loading ? "..." : verifiedReviews}
          caption="From verified purchases"
          icon={Users}
          index={2}
        />
      </div>

      {/* Reviews Table */}
      <Reveal>
        <div className="overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60">
          {/* Search and Filter */}
          <div className="flex flex-col gap-4 border-b border-[#E8E1D6] p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-[#25221F]">
                All Reviews
              </h2>
              <p className="mt-1 text-sm text-[#77716A]">
                {filteredReviews.length} reviews found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49D93]"
                />
                <input
                  type="text"
                  placeholder="Search reviews..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 py-3.5 pl-11 pr-4 text-sm text-[#25221F] shadow-inner outline-none transition-all placeholder:text-[#A49D93] hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15 sm:w-56"
                />
              </div>

              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
                className="rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm text-[#25221F] shadow-inner outline-none transition-all hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>

              <button
                type="button"
                onClick={fetchReviews}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25221F]/20 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white disabled:opacity-50"
              >
                <RefreshCw
                  size={15}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="bg-[#FDFBF7] text-xs uppercase tracking-wider text-[#77716A]">
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Product</th>
                  <th className="px-5 py-4 font-semibold">Review</th>
                  <th className="px-5 py-4 font-semibold">Rating</th>
                  <th className="px-5 py-4 font-semibold">Purchase</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0EBE3]">
                {loading ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-sm text-[#77716A]"
                    >
                      Loading reviews...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center">
                      <p className="text-sm text-red-600">{error}</p>
                      <button
                        type="button"
                        onClick={fetchReviews}
                        className="mt-4 rounded-full border border-[#25221F]/20 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white"
                      >
                        Try again
                      </button>
                    </td>
                  </tr>
                ) : filteredReviews.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-5 py-14 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30">
                        <MessageSquare size={26} />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-[#25221F]">
                        No reviews found
                      </p>
                      <p className="mt-1 text-xs text-[#A49D93]">
                        {search || ratingFilter !== "all"
                          ? "Try changing your search or filters."
                          : "Customer reviews will appear here."}
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredReviews.map((review) => (
                    <tr
                      key={review._id}
                      className="align-top transition-colors hover:bg-[#FDFBF7]"
                    >
                      {/* Customer */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-sm font-semibold text-white shadow-md shadow-[#B08D57]/25">
                            {review.userImage ? (
                              <Image
                                src={review.userImage}
                                alt={review.userName || "Customer"}
                                fill
                                sizes="40px"
                                className="object-cover"
                                unoptimized
                              />
                            ) : (
                              (review.userName || "C")
                                .charAt(0)
                                .toUpperCase()
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#25221F]">
                              {review.userName || "Customer"}
                            </p>
                            <p className="mt-0.5 text-xs text-[#A49D93]">
                              {formatDate(review.createdAt)}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Product */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {review.productImage ? (
                            <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-[#F8F5EF]">
                              <Image
                                src={review.productImage}
                                alt={review.productName || "Perfume"}
                                width={48}
                                height={48}
                                sizes="48px"
                                className="object-cover"
                              />
                            </div>
                          ) : (
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#F8F5EF] text-[#A49D93]">
                              <MessageSquare size={18} />
                            </div>
                          )}

                          <span className="max-w-40 text-sm font-semibold text-[#25221F]">
                            {review.productName || "Product unavailable"}
                          </span>
                        </div>
                      </td>

                      {/* Review */}
                      <td className="max-w-xs px-5 py-4">
                        <p className="line-clamp-3 whitespace-pre-wrap break-words text-sm leading-6 text-[#55504A]">
                          {review.comment || "—"}
                        </p>
                      </td>

                      {/* Rating */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Stars rating={review.rating} />
                          <span className="text-xs font-medium text-[#77716A]">
                            {review.rating}/5
                          </span>
                        </div>
                      </td>

                      {/* Purchase */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm ring-1 ring-black/5 ${
                            review.verifiedPurchase
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-[#F8F5EF] text-[#77716A]"
                          }`}
                        >
                          {review.verifiedPurchase && <BadgeCheck size={13} />}
                          {review.verifiedPurchase ? "Verified" : "Not verified"}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-[#77716A]">
                        {formatDate(review.createdAt)}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => handleDelete(review)}
                            disabled={isDeleting}
                            aria-label={`Delete review by ${review.userName || "customer"}`}
                            className="rounded-full p-2.5 text-[#A49D93] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-50 hover:text-red-600 hover:shadow-md disabled:opacity-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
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
                Showing {filteredReviews.length} of {reviews.length} reviews
              </p>
            </div>
          )}
        </div>
      </Reveal>

      <DeleteReviewModal
        isOpen={Boolean(reviewToDelete)}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            setReviewToDelete(null);
            setDeleteError("");
          }
        }}
        onConfirm={confirmDelete}
        isDeleting={isDeleting}
        error={deleteError}
        userName={reviewToDelete?.userName}
        productName={reviewToDelete?.productName}
      />
    </section>
  );
}
