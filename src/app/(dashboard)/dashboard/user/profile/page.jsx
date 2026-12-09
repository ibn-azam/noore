
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  UserRound,
  Mail,
  CalendarDays,
  ShieldCheck,
  Pencil,
  X,
  Check,
  LoaderCircle,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Reveal from "@/components/motion/Reveal";
import MotionProvider from "@/components/motion/MotionProvider";
import DeleteAccountModal from "@/components/dashboard/dashboardUser/DeleteAccountModal";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function UserProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  // Get authentication token
  const getToken = async () => {
    const result = await authClient.token();
    return result?.data?.token || result?.token;
  };

  // Fetch profile from MongoDB
  const fetchProfile = async () => {
    try {
      setLoading(true);

      const token = await getToken();

      if (!token) {
        throw new Error("Authentication token not found.");
      }

      const response = await fetch(`${API_URL}/api/profile`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load profile.");
      }

      setUser(data.user);
      setName(data.user.name || "");
    } catch (error) {
      console.error("Fetch Profile Error:", error);
      toast.error(error.message || "Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => fetchProfile());

    return () => cancelAnimationFrame(frame);
  }, []);

  // Update profile using PATCH API
  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter your full name.");
      return;
    }

    if (name.trim() === user.name) {
      setEditing(false);
      return;
    }

    try {
      setSaving(true);

      const token = await getToken();

      if (!token) {
        throw new Error("Authentication token not found.");
      }

      const response = await fetch(`${API_URL}/api/profile`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: name.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile.");
      }

      setUser(data.user);
      setName(data.user.name || "");
      setEditing(false);

      toast.success("Profile updated successfully.");
    } catch (error) {
      console.error("Update Profile Error:", error);
      toast.error(error.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  // Delete account using Better Auth
  const handleDeleteAccount = async (password) => {
    try {
      setDeleting(true);
      setDeleteError(null);

      const { error } = await authClient.deleteUser(
        password ? { password } : {}
      );

      if (error) {
        // Sessions older than a day are no longer "fresh": Better Auth
        // then requires the account password to delete the user.
        if (error.code === "SESSION_EXPIRED" && !password) {
          throw new Error(
            "Your session has expired. Enter your password above to confirm deletion, or sign in again and retry."
          );
        }

        if (error.code === "CREDENTIAL_ACCOUNT_NOT_FOUND") {
          throw new Error(
            "This account has no password (for example, Google sign-in). Leave the password field empty and try again."
          );
        }

        throw new Error(
          error.message || "Failed to delete your account."
        );
      }

      toast.success("Your account has been deleted.");

      setShowDeleteModal(false);
      setDeleteError(null);

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Delete Account Error:", error);
      setDeleteError(error.message || "Failed to delete account.");
    } finally {
      setDeleting(false);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setName(user?.name || "");
    setEditing(false);
  };

  // Format account creation date
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Loading state
  if (loading) {
    return (
      <MotionProvider>
        <div className="flex min-h-[400px] flex-col items-center justify-center">
          <Reveal>
            <div className="text-center">
              <LoaderCircle
                size={30}
                className="mx-auto animate-spin text-[#B08D57]"
              />
              <p className="mt-4 text-sm text-[#77716A]">
                Loading your profile...
              </p>
            </div>
          </Reveal>
        </div>
      </MotionProvider>
    );
  }

  // Error state
  if (!user) {
    return (
      <MotionProvider>
        <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
          <Reveal>
            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30">
                <UserRound size={32} />
              </div>

              <p className="mt-5 text-sm text-[#77716A]">
                Unable to load your profile.
              </p>

              <button
                onClick={fetchProfile}
                className="mt-5 rounded-full bg-[#25221F] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
              >
                Try Again
              </button>
            </div>
          </Reveal>
        </div>
      </MotionProvider>
    );
  }

  return (
    <MotionProvider>
      <section className="mx-auto w-[calc(100%_-_2rem)] space-y-5 py-6 md:py-8">
        {/* Page Heading */}
        <Reveal>
          <div>
            <p className="inline-flex items-center rounded-full border border-[#B08D57]/30 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D57] shadow-sm">
              Account Settings
            </p>

            <h1 className="mt-4 font-heading text-4xl font-medium leading-tight text-[#25221F] md:text-5xl">
              My Profile
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#77716A]">
              Manage your personal information and account details.
            </p>
          </div>
        </Reveal>

        {/* Profile Card */}
        <Reveal>
          <div className="overflow-hidden rounded-[20px] border border-[#E8E1D6] bg-white shadow-[0_10px_35px_rgba(37,34,31,0.05)] ring-1 ring-[#E8E1D6]/60">
            {/* Profile Header */}
            <div className="flex flex-col gap-5 border-b border-[#E8E1D6] bg-[linear-gradient(180deg,#FFFFFF_0%,#F8F5EF_100%)] p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-lg shadow-[#B08D57]/20 ring-2 ring-[#B08D57]">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "Profile"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound size={32} className="text-[#B08D57]" />
                  )}
                </div>

                <div className="min-w-0">
                  <h2 className="font-heading text-2xl font-semibold text-[#25221F]">
                    {user.name}
                  </h2>

                  <p className="mt-2 inline-flex items-center rounded-full border border-[#B08D57]/25 bg-[#B08D57]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#8D7045]">
                    {user.role || "User"} Account
                  </p>
                </div>
              </div>

              {!editing ? (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25221F] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#25221F]/20 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#25221F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25221F] hover:bg-[#25221F] hover:text-white disabled:opacity-60"
                >
                  <X size={16} />
                  Cancel
                </button>
              )}
            </div>

            {/* Profile Information */}
            <form onSubmit={handleUpdateProfile} className="p-6 md:p-8">
              <div>
                <h3 className="mb-6 font-heading text-2xl font-semibold text-[#25221F]">
                  Personal Information
                </h3>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                      <UserRound size={16} />
                      Full Name
                    </label>

                    {editing ? (
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        maxLength={100}
                        required
                        className="w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-4 py-3.5 text-sm text-[#25221F] shadow-inner outline-none transition-all placeholder:text-[#A49D93] hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15"
                      />
                    ) : (
                      <p className="rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/70 px-4 py-3.5 text-sm text-[#25221F] shadow-inner">
                        {user.name || "Not available"}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                      <Mail size={16} />
                      Email Address
                    </label>

                    <div className="flex items-center gap-2 rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/70 px-4 py-3.5 shadow-inner">
                      <span className="min-w-0 flex-1 break-all text-sm text-[#25221F]">
                        {user.email}
                      </span>

                      {user.emailVerified && (
                        <ShieldCheck
                          size={17}
                          className="shrink-0 text-green-600"
                        />
                      )}
                    </div>

                    <p className="mt-2 text-xs text-[#A49D93]">
                      Your email address cannot be changed here.
                    </p>
                  </div>

                  {/* Account Creation Date */}
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                      <CalendarDays size={16} />
                      Account Created
                    </label>

                    <p className="rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/70 px-4 py-3.5 text-sm text-[#25221F] shadow-inner">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>

                  {/* Account Role */}
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#77716A]">
                      <ShieldCheck size={16} />
                      Account Role
                    </label>

                    <p className="rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/70 px-4 py-3.5 text-sm capitalize text-[#25221F] shadow-inner">
                      {user.role || "User"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Save Changes */}
              {editing && (
                <div className="mt-8 flex justify-end border-t border-[#E8E1D6] pt-6">
                  <button
                    type="submit"
                    disabled={saving || !name.trim()}
                    className="flex items-center justify-center gap-2 rounded-full bg-[#25221F] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? (
                      <>
                        <LoaderCircle size={16} className="animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Check size={16} />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </div>
        </Reveal>

        {/* Delete Account Section */}
        <Reveal>
          <div className="overflow-hidden rounded-[20px] border border-red-200 bg-white shadow-[0_10px_35px_rgba(37,34,31,0.04)]">
            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-50">
                  <Trash2 size={21} className="text-red-600" />
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-semibold text-[#25221F]">
                    Delete Account
                  </h3>

                  <p className="mt-2 max-w-xl text-sm leading-7 text-[#77716A]">
                    Permanently delete your Noore account and its
                    authentication information. You will no longer be able
                    to sign in using this account.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowDeleteModal(true)}
                disabled={deleting}
                className="flex shrink-0 items-center justify-center gap-2 rounded-full border border-red-200 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-red-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-600 hover:text-white disabled:opacity-50"
              >
                <Trash2 size={16} />
                Delete Account
              </button>
            </div>
          </div>
        </Reveal>

        {/* Separate Delete Modal */}
        <DeleteAccountModal
          key={showDeleteModal ? "delete-open" : "delete-closed"}
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeleteError(null);
          }}
          onConfirm={handleDeleteAccount}
          deleting={deleting}
          error={deleteError}
        />
      </section>
    </MotionProvider>
  );
}
