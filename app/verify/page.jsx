"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import OtpBox from "@/app/components/OtpBox";

const VerifyContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [targetEmail, setTargetEmail] = useState("your registered email");
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  // Resolve email from URL query (?email=...) or sessionStorage
  useEffect(() => {
    const queryEmail = searchParams.get("email")?.trim();

    if (queryEmail) {
      setTargetEmail(queryEmail);
      try {
        sessionStorage.setItem("pending_otp_email", queryEmail);
      } catch {
        // Ignore storage errors
      }
      return;
    }

    try {
      const savedEmail = sessionStorage.getItem("pending_otp_email");
      if (savedEmail) {
        setTargetEmail(savedEmail);
      }
    } catch {
      // Ignore storage errors
    }
  }, [searchParams]);

  const clearFeedback = () => {
    if (error) setError("");
    if (statusMessage) setStatusMessage("");
  };

  const handleVerifyOtp = async (code, { isIncomplete } = {}) => {
    if (isVerifying) return;

    if (isIncomplete) {
      setError("Please enter all 6 digits of the OTP.");
      return;
    }

    setError("");
    setStatusMessage("");
    setIsVerifying(true);

    try {
      // TODO: Replace with your actual verify OTP API call, e.g.:
      // const res = await fetch("/api/auth/verify-otp", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email: targetEmail, otp: code }),
      // });
      // if (!res.ok) throw new Error("Invalid or expired OTP.");

      await new Promise((resolve) => setTimeout(resolve, 900));

      setStatusMessage("OTP verified successfully! Redirecting...");

      setTimeout(() => {
        router.push(
          `/reset-password?email=${encodeURIComponent(targetEmail)}`
        );
      }, 500);
    } catch (err) {
      setError(err?.message || "Invalid or expired OTP. Please try again.");
      setIsVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (isResending) return false;

    setError("");
    setStatusMessage("");
    setIsResending(true);

    try {
      // TODO: Replace with your actual resend OTP API call
      await new Promise((resolve) => setTimeout(resolve, 700));

      setStatusMessage("A new OTP has been sent to your email.");
      return true;
    } catch (err) {
      setError(err?.message || "Failed to resend OTP. Please try again.");
      return false;
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#f8fafc] flex items-center justify-center px-4 py-10">
      {/* Soft decorative corner shapes inside section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 z-0 h-72 w-72 rounded-full bg-emerald-200/45 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 z-0 h-72 w-72 rounded-full bg-teal-200/45 blur-2xl"
      />

      <main className="relative z-10 w-full max-w-md rounded-2xl bg-white border border-slate-100 shadow-[0_12px_36px_rgba(15,23,42,0.08)] px-5 py-8 sm:px-9 sm:py-10">
        {/* Shield checkmark badge */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 border border-sky-100">
          <svg
            className="h-9 w-9 text-sky-500"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        {/* Heading & target email */}
        <div className="text-center">
          <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900">
            Verify OTP
          </h1>
          <p className="mt-2 text-sm text-slate-500 break-all">
            OTP send to{" "}
            <span className="font-semibold text-[#00a86b]">{targetEmail}</span>
          </p>
        </div>

        {/* Reusable OTP Box Component */}
        <OtpBox
          onVerify={handleVerifyOtp}
          onResend={handleResendOtp}
          onChangeEmail={() => router.push("/forgot-password")}
          isVerifying={isVerifying}
          isResending={isResending}
          error={error}
          statusMessage={statusMessage}
          clearFeedback={clearFeedback}
          resendSeconds={60}
        />
      </main>
    </div>
  );
};

const Verify = () => {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f8fafc]" />}>
      <VerifyContent />
    </Suspense>
  );
};

export default Verify;