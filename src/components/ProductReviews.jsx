"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Star, Pencil, TrashBin, Xmark } from "@gravity-ui/icons";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function ProductReviews({ productId }) {
  const { data: session, isPending: sessionLoading } = authClient.useSession();

  const currentUser = session?.user;

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);

  const myReview = reviews.find(
    (review) => String(review.userId) === String(currentUser?.id),
  );

  // Fetch reviews
  const fetchReviews = useCallback(async () => {
    if (!API_URL || !productId) {
      setLoading(false);
      console.error("API URL or Product ID is missing");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/reviews/${productId}`, {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load reviews");
      }

      setReviews(data.reviews || []);
      setAverageRating(Number(data.averageRating) || 0);
      setTotalReviews(Number(data.totalReviews) || 0);
    } catch (error) {
      console.error("Reviews Fetch Error:", error);
      toast.error(error.message || "Failed to load reviews");
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    setLoading(true);
    fetchReviews();
  }, [fetchReviews]);

  // Get Better Auth JWT
  const getToken = async () => {
    const result = await authClient.token();
    return result?.data?.token || result?.token;
  };

  // Submit or update review
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      toast.error("Please login to write a review.");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write your review.");
      return;
    }

    if (comment.trim().length > 1000) {
      toast.error("Your review cannot exceed 1000 characters.");
      return;
    }

    setSubmitting(true);

    try {
      const token = await getToken();

      if (!token) {
        toast.error("Please login first.");
        return;
      }

      const url = myReview
        ? `${API_URL}/api/reviews/${myReview._id}`
        : `${API_URL}/api/reviews/${productId}`;

      const response = await fetch(url, {
        method: myReview ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rating,
          comment: comment.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit review");
      }

      toast.success(data.message || "Review saved successfully");

      setComment("");
      setRating(5);
      setEditing(false);

      await fetchReviews();
    } catch (error) {
      console.error("Review Submit Error:", error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  // Edit review
  const handleEdit = () => {
    if (!myReview) return;

    setRating(myReview.rating);
    setComment(myReview.comment);
    setEditing(true);
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditing(false);
    setComment("");
    setRating(5);
  };

  // Delete review
  const handleDelete = async () => {
    if (!myReview || deleting) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete your review?",
    );

    if (!confirmed) return;

    setDeleting(true);

    try {
      const token = await getToken();

      if (!token) {
        toast.error("Please login first.");
        return;
      }

      const response = await fetch(`${API_URL}/api/reviews/${myReview._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete review");
      }

      toast.success(data.message || "Review deleted successfully");

      setComment("");
      setRating(5);
      setEditing(false);

      await fetchReviews();
    } catch (error) {
      console.error("Delete Review Error:", error);
      toast.error(error.message || "Failed to delete review");
    } finally {
      setDeleting(false);
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const isEdited = (review) => {
    if (!review.createdAt || !review.updatedAt) return false;

    return (
      new Date(review.updatedAt).getTime() >
      new Date(review.createdAt).getTime() + 1000
    );
  };

  if (loading || sessionLoading) {
    return (
      <section className="w-full py-10 text-center text-sm text-[#77716A]">
        Loading reviews...
      </section>
    );
  }

  return (
    <section className="w-full">
      {/* Heading */}
      <div className="mb-5">
        <p className="inline-flex items-center rounded-full border border-[#B08D57]/30 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D57] shadow-sm">
          Customer feedback
        </p>

        <h2 className="mt-4 font-heading text-3xl font-medium leading-tight text-[#25221F] md:text-4xl">
          Reviews & Ratings
        </h2>
      </div>

      {/* Rating Summary */}
      <div className="mb-5 flex flex-wrap items-center gap-5 rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(37,34,31,0.10)] md:p-6">
        <div>
          <p className="font-heading text-5xl font-semibold text-[#B08D57]">
            {averageRating.toFixed(1)}
          </p>

          <div className="mt-2 flex gap-1 text-[#B08D57]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="h-4 w-4"
                fill={
                  star <= Math.round(averageRating) ? "currentColor" : "none"
                }
              />
            ))}
          </div>
        </div>

        <div>
          <p className="font-medium text-[#25221F]">Customer Reviews</p>

          <p className="mt-1 text-sm text-[#77716A]">
            Based on {totalReviews} {totalReviews === 1 ? "review" : "reviews"}
          </p>
        </div>
      </div>

      {/* Review Form */}
      {currentUser && (!myReview || editing) && (
        <form
          onSubmit={handleSubmit}
          className="mb-5 rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60 sm:p-7"
        >
          <h3 className="mb-5 font-heading text-2xl text-[#25221F]">
            {editing ? "Edit Your Review" : "Write a Review"}
          </h3>

          <p className="mb-3 text-sm text-[#77716A]">Your Rating</p>

          <div className="mb-6 flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="text-[#B08D57]"
                aria-label={`Rate ${star} stars`}
              >
                <Star
                  className="h-7 w-7 transition-transform hover:scale-110"
                  fill={star <= rating ? "currentColor" : "none"}
                />
              </button>
            ))}
          </div>

          <label className="mb-2 block text-sm text-[#37312B]">
            Your Experience
          </label>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience with this fragrance..."
            rows={4}
            maxLength={1000}
            required
            className="w-full resize-none rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm leading-7 text-[#25221F] shadow-inner outline-none transition-all placeholder:text-[#A49D93] hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15"
          />

          <div className="mt-2 text-right text-xs text-[#77716A]">
            {comment.length}/1000
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25221F] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? "Submitting..."
                : editing
                  ? "Update Review"
                  : "Submit Review"}
            </button>

            {editing && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E8E1D6] bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#77716A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
              >
                <Xmark />
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {/* Login Message */}
      {!currentUser && (
        <p className="mb-5 rounded-[20px] border border-dashed border-[#B08D57]/40 bg-white/70 px-5 py-6 text-center text-sm text-[#77716A] shadow-sm">
          Please log in to write a review. Only customers who have received this
          perfume can submit a review.
        </p>
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[#B08D57]/40 bg-white/70 px-5 py-16 text-center shadow-sm">
          <p className="font-heading text-2xl font-semibold text-[#25221F]">
            No reviews yet
          </p>

          <p className="mt-2 max-w-sm text-sm text-[#77716A]">
            Be the first to share your experience.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {reviews.map((review) => (
            <article
              key={review._id}
              className="rounded-[20px] border border-[#E8E1D6] bg-white p-5 shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(37,34,31,0.10)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  {review.userImage ? (
                    <img
                      src={review.userImage}
                      alt={review.userName || "Customer"}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] font-medium text-white shadow-lg shadow-[#B08D57]/30">
                      {review.userName?.charAt(0)?.toUpperCase() || "C"}
                    </div>
                  )}

                  <div>
                    <p className="font-medium text-[#25221F]">
                      {review.userName || "Customer"}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <div className="flex gap-1 text-[#B08D57]">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="h-3.5 w-3.5"
                            fill={
                              star <= Number(review.rating)
                                ? "currentColor"
                                : "none"
                            }
                          />
                        ))}
                      </div>

                      {review.verifiedPurchase && (
                        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          Verified Purchase
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#77716A]">
                  {formatDate(review.createdAt)}

                  {isEdited(review) && <span className="ml-2">(Edited)</span>}
                </p>
              </div>

              <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[#77716A]">
                {review.comment}
              </p>

              {/* Owner Actions */}
              {String(currentUser?.id) === String(review.userId) && (
                <div className="mt-4 flex gap-4">
                  <button
                    type="button"
                    onClick={handleEdit}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E8E1D6] bg-white px-4 py-2.5 text-xs font-semibold text-[#77716A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B08D57]/40 hover:text-[#B08D57]"
                  >
                    <Pencil />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={deleting}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E8E1D6] bg-white px-4 py-2.5 text-xs font-semibold text-[#77716A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <TrashBin />
                    {deleting ? "Deleting..." : "Delete"}
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
