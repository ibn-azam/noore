
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "@gravity-ui/icons";
import {
  Form,
  TextField,
  Label,
  Input,
  FieldError,
  Button,
} from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const inputClass =
  "w-full rounded-xl border border-[#E8E1D6] bg-[#F8F5EF]/50 px-5 py-4 text-sm text-[#25221F] shadow-inner outline-none transition-all placeholder:text-[#A49D93] hover:border-[#B08D57]/60 focus:border-[#B08D57] focus:bg-white focus:ring-4 focus:ring-[#B08D57]/15";

export default function RegisterPage() {
  const  router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setIsLoading(true);

  const formData = new FormData(e.currentTarget);
  const userData = Object.fromEntries(formData.entries());

  toast.promise(
    authClient.signUp
      .email({
        name: userData.name,
        email: userData.email,
        password: userData.password,
      })
      .then(({ data, error }) => {
        if (error) throw new Error(error.message);
        return data;
      }),
    {
      loading: "Creating account...",
      success: () => {
        router.push("/login");
        return "Account created!";
      },
      error: (err) => err.message || "Something went wrong.",
      finally: () => setIsLoading(false),
    }
  );
};

const handleGoogleSignIn = async () => {
  const data = await authClient.signIn.social({
    provider: "google",
    callbackURL: "/"
  });
}

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#F8F5EF_0%,#FFFFFF_100%)] px-5 py-16 md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#B08D57]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#B08D57]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B08D57]/50 to-transparent" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-6 bottom-6 select-none font-[var(--font-heading)] text-[10rem] font-semibold italic leading-none text-[#B08D57]/5 md:text-[14rem]">
        Noore
      </span>

      <div className="relative mx-auto grid max-w-5xl overflow-hidden rounded-[24px] border border-[#E8E1D6] bg-white shadow-[0_30px_70px_rgba(37,34,31,0.10)] ring-1 ring-[#E8E1D6]/60 md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,#25221F_0%,#171512_100%)] p-10 text-white md:flex lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-[#B08D57]/20" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-[#B08D57]/20" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-[#B08D57]/15 blur-3xl" />
          <div className="relative">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white shadow-lg shadow-[#B08D57]/30">
              <Sparkles width={28} height={28} className="text-white" />
            </div>
            <p className="inline-flex items-center rounded-full border border-[#B08D57]/30 bg-[#B08D57]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9BE91]">
              Discover Noore
            </p>
            <h1 className="mt-5 font-[var(--font-heading)] text-4xl leading-tight lg:text-5xl">
              Your next favorite,
              <span className="block italic text-[#D9BE91]">starts here.</span>
            </h1>
          </div>
          <p className="relative mt-12 max-w-xs text-sm leading-7 text-white/60">
            Create an account and begin discovering fragrances selected to make
            every moment memorable.
          </p>
        </div>

        <div className="bg-[linear-gradient(180deg,#FFFFFF_0%,#F8F5EF_100%)] p-7 sm:p-10 lg:p-14">
          <div className="mb-8 md:hidden">
            <Link
              href="/"
              className="font-[var(--font-heading)] text-3xl font-semibold tracking-wide text-[#25221F]"
            >
              Noore<span className="text-[#B08D57]">.</span>
            </Link>
          </div>

          <p className="inline-flex items-center gap-3 rounded-full border border-[#B08D57]/30 bg-[#F8F5EF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D57]">
            Your account
          </p>
          <h2 className="mt-4 font-[var(--font-heading)] text-4xl font-medium text-[#25221F] sm:text-5xl">
            Create account
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#77716A]">
            Join Noore to continue your fragrance journey.
          </p>

          <Form
            onSubmit={handleSubmit}
            validationBehavior="native"
            className="mt-8 space-y-6"
          >
            {/* Full Name */}
            <TextField
              name="name"
              isRequired
              className="w-full"
              validate={(value) =>
                (value ?? "").trim().length >= 2 ||
                "Name must be at least 2 characters."
              }
            >
              <Label className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-[#37312B]">
                Full name
              </Label>
              <Input
                type="text"
                autoComplete="name"
                placeholder="Your name"
                className={inputClass}
              />
              <FieldError className="mt-1.5 text-xs text-[#37312B]/50" />
            </TextField>

            {/* Email */}
            <TextField name="email" type="email" isRequired className="w-full">
              <Label className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-[#37312B]">
                Email address
              </Label>
              <Input
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
              />
              <FieldError className="mt-1.5 text-xs text-[#37312B]/50" />
            </TextField>

            {/* Password */}
            <TextField
              name="password"
              type="password"
              isRequired
              className="w-full"
              validate={(value) =>
                (value ?? "").length >= 8 ||
                "Password must be at least 8 characters."
              }
            >
              <Label className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-[#37312B]">
                Password
              </Label>
              <Input
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                className={inputClass}
              />
              <FieldError className="mt-1.5 text-xs text-[#37312B]/50" />
            </TextField>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600" role="alert">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              isDisabled={isLoading}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#25221F] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-xl shadow-[#25221F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B08D57] hover:shadow-[#B08D57]/30 disabled:opacity-60"
            >
              {isLoading ? "Creating account..." : "Create account"}
              <ArrowUpRight
                width={16}
                height={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Button>
          </Form>

          <div aria-hidden="true" className="mt-7 flex items-center gap-4">
            <span className="h-px flex-1 bg-[#E8E1D6]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#999188]">
              or
            </span>
            <span className="h-px flex-1 bg-[#E8E1D6]" />
          </div>

          <button
          onClick={handleGoogleSignIn}
            type="button"
            className="mt-5 flex w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#E8E1D6] bg-white px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#37312B] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B08D57]/60 hover:shadow-lg hover:shadow-[#B08D57]/15"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24z" />
              <path fill="#FBBC05" d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.99 11.99 0 0 0 12 0 11.99 11.99 0 0 0 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
            </svg>
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-[#77716A]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#8D7045] underline decoration-[#B08D57]/40 underline-offset-4 transition-all hover:text-[#25221F] hover:decoration-[#B08D57]"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
