
"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Trash2, X, LoaderCircle } from "lucide-react";

export default function DeleteAccountModal({
  isOpen,
  onClose,
  onConfirm,
  deleting,
  error,
}) {
  const [confirmation, setConfirmation] = useState("");
  const [password, setPassword] = useState("");

  // Close on Escape and lock body scroll while open. Inputs are reset
  // when the parent remounts this modal via `key` on open/close.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !deleting) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, deleting, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (deleting) return;

    setConfirmation("");
    setPassword("");
    onClose();
  };

  const canConfirm =
    confirmation.trim().toUpperCase() === "DELETE" && !deleting;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!canConfirm) return;

    onConfirm(password ? password : undefined);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#25221F]/60 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-account-title"
        className="relative w-full max-w-md overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white p-6 shadow-2xl md:p-8"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          disabled={deleting}
          aria-label="Close dialog"
          className="absolute right-5 top-5 rounded-full p-2 text-[#77716A] transition hover:bg-[#F8F5EF] hover:text-[#25221F] disabled:opacity-50"
        >
          <X size={19} />
        </button>

        {/* Icon */}
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
          <AlertTriangle size={26} className="text-red-600" />
        </div>

        {/* Content */}
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-red-600">
          Danger Zone
        </p>

        <h2
          id="delete-account-title"
          className="font-heading text-3xl font-semibold text-[#25221F]"
        >
          Delete Account?
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#77716A]">
          Are you sure you want to permanently delete your Noore account?
          Your authentication account and associated login sessions will
          be removed. This action cannot be undone.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Confirmation Input */}
          <div className="mt-6">
            <label
              htmlFor="delete-confirmation"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]"
            >
              Type DELETE to confirm
            </label>

            <input
              id="delete-confirmation"
              type="text"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              placeholder="Type DELETE"
              disabled={deleting}
              autoComplete="off"
              autoFocus
              className="w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm text-[#25221F] outline-none transition placeholder:text-[#A49D93] focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100 disabled:opacity-60"
            />
          </div>

          {/* Password Input */}
          <div className="mt-4">
            <label
              htmlFor="delete-password"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]"
            >
              Your Password
            </label>

            <input
              id="delete-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              disabled={deleting}
              autoComplete="current-password"
              className="w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm text-[#25221F] outline-none transition placeholder:text-[#A49D93] focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100 disabled:opacity-60"
            />

            <p className="mt-2 text-xs leading-5 text-[#A49D93]">
              Required if you have not signed in recently. If you sign in
              with Google or another social account, leave this blank.
            </p>
          </div>

          {/* Error */}
          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            >
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClose}
              disabled={deleting}
              className="rounded-full border border-[#E8E1D6] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#25221F] transition hover:bg-[#F8F5EF] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!canConfirm}
              className="flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {deleting ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 size={16} />
                  Delete Account
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
