"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeftLong } from "react-icons/fa6";
import Link from "next/link";

const ForgotPassword = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your registered email address.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) return "Please enter a valid email address.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();

      // TODO: Replace with your actual API call, e.g.:
      // const res = await fetch("/api/auth/forgot-password", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email: normalizedEmail }),
      // });
      // if (!res.ok) throw new Error("Failed to send OTP.");

      await new Promise((resolve) => setTimeout(resolve, 900));

      try {
        sessionStorage.setItem("pending_otp_email", normalizedEmail);
      } catch {
        // Ignore storage errors in restricted environments
      }

      router.push(`/verify?email=${encodeURIComponent(normalizedEmail)}`);
    } catch (err) {
      setError(err?.message || "Could not send OTP right now. Please try again.");
      setIsSubmitting(false);
    }
  };

  const handleBackToLogin = (e) => {
    e.preventDefault();
    router.push("/login");
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#f8fafc] flex items-center justify-center px-4 py-10">
      {/* Soft decorative corner shapes matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-200/45 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-200/45 blur-2xl"
      />

      <main className="relative z-10 w-full max-w-md rounded-2xl bg-white border border-slate-100 shadow-[0_12px_36px_rgba(15,23,42,0.08)] px-6 py-8 sm:px-9 sm:py-10">
        {/* Lock badge icon */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 border border-amber-100 shadow-xs">
          <div className="relative flex items-center justify-center">
            <svg
              className="h-9 w-9 text-amber-500"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
                clipRule="evenodd"
              />
            </svg>
            <span className="-ml-2 mt-3 flex h-5 w-5 items-center justify-center rounded-full bg-sky-500 text-xs font-bold text-white ring-2 ring-white">
              ?
            </span>
          </div>
        </div>

        {/* Heading & subtitle */}
        <div className="text-center">
          <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900">
            Forgot Password
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
            Enter your registered email address and we&apos;ll send you a
            One-Time Password (OTP) to reset your password.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <div>
            <label htmlFor="forgot-email" className="sr-only">
              Email Id
            </label>
            <input
              id="forgot-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email Id"
              value={email}
              disabled={isSubmitting}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "forgot-email-error" : undefined}
              className={`w-full rounded-lg border px-4 py-3.5 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 disabled:bg-slate-50 disabled:cursor-not-allowed ${
                error
                  ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-200 focus:border-[#00a86b] focus:ring-[#00a86b]/20"
              }`}
            />
            {error && (
              <p
                id="forgot-email-error"
                role="alert"
                className="mt-2 text-xs sm:text-sm font-medium text-rose-600"
              >
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            // className="w-full rounded-lg bg-[#00a86b] hover:bg-[#00925d] active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed py-3.5 px-4 text-sm font-semibold tracking-wider text-white uppercase shadow-sm transition cursor-pointer flex items-center justify-center gap-2"
            className="w-full rounded-lg bg-primary hover:bg-[#00925d] active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed py-3.5 px-4 text-sm font-semibold tracking-wider text-white uppercase shadow-sm transition cursor-pointer flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Sending OTP...</span>
              </>
            ) : (
              "SUBMIT"
            )}
          </button>
        </form>

        {/* Back to login */}
        <div className="mt-6 text-center">
          <Link
            href="/login"
            onClick={handleBackToLogin}
            className="inline-flex items-center gap-1.5 text-primary text-xs sm:text-sm font-medium  hover:text-slate-900 transition"
          >
            {/* <span aria-hidden="true">←</span> */}
            <span aria-hidden="true"><FaArrowLeftLong /></span>
            <span>Back to login</span>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default ForgotPassword;