"use client";

import React, { useEffect, useRef, useState } from "react";

const OTP_LENGTH = 6;
const DEFAULT_RESEND_SECONDS = 60;

const OtpBox = ({
  onVerify,
  onResend,
  onChangeEmail,
  isVerifying = false,
  isResending = false,
  error = "",
  statusMessage = "",
  clearFeedback,
  resendSeconds = DEFAULT_RESEND_SECONDS,
}) => {
  const [otp, setOtp] = useState(() => Array(OTP_LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(resendSeconds);
  const inputRefs = useRef([]);

  // Countdown timer for Resend OTP
  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  // Focus first box on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const focusInput = (index) => {
    const clamped = Math.max(0, Math.min(OTP_LENGTH - 1, index));
    inputRefs.current[clamped]?.focus();
  };

  const resetFeedback = () => {
    if (typeof clearFeedback === "function") {
      clearFeedback();
    }
  };

  const handleChange = (index, rawValue) => {
    const digitsOnly = rawValue.replace(/\D/g, "");

    // Multi-digit input or paste inside a box
    if (digitsOnly.length > 1) {
      const nextOtp = [...otp];
      for (let i = 0; i < OTP_LENGTH - index && i < digitsOnly.length; i++) {
        nextOtp[index + i] = digitsOnly[i];
      }
      setOtp(nextOtp);
      resetFeedback();
      focusInput(Math.min(OTP_LENGTH - 1, index + digitsOnly.length));
      return;
    }

    const nextOtp = [...otp];
    nextOtp[index] = digitsOnly;
    setOtp(nextOtp);
    resetFeedback();

    if (digitsOnly && index < OTP_LENGTH - 1) {
      focusInput(index + 1);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const nextOtp = [...otp];
        nextOtp[index] = "";
        setOtp(nextOtp);
        resetFeedback();
      } else if (index > 0) {
        const nextOtp = [...otp];
        nextOtp[index - 1] = "";
        setOtp(nextOtp);
        resetFeedback();
        focusInput(index - 1);
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      focusInput(index - 1);
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      e.preventDefault();
      focusInput(index + 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text") || "";
    const digits = pastedText.replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!digits) return;

    const nextOtp = Array(OTP_LENGTH).fill("");
    for (let i = 0; i < digits.length; i++) {
      nextOtp[i] = digits[i];
    }
    setOtp(nextOtp);
    resetFeedback();
    focusInput(Math.min(OTP_LENGTH - 1, digits.length));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isVerifying) return;

    const code = otp.join("");
    if (code.length < OTP_LENGTH) {
      const firstEmpty = otp.findIndex((d) => !d);
      if (firstEmpty !== -1) focusInput(firstEmpty);
      if (typeof onVerify === "function") {
        onVerify(code, { isIncomplete: true });
      }
      return;
    }

    if (typeof onVerify === "function") {
      await onVerify(code, { isIncomplete: false });
    }
  };

  const handleResendClick = async () => {
    if (secondsLeft > 0 || isResending) return;

    if (typeof onResend === "function") {
      const sent = await onResend();
      if (sent !== false) {
        setOtp(Array(OTP_LENGTH).fill(""));
        setSecondsLeft(resendSeconds);
        focusInput(0);
      }
    } else {
      setOtp(Array(OTP_LENGTH).fill(""));
      setSecondsLeft(resendSeconds);
      focusInput(0);
    }
  };

  const isComplete = otp.every((d) => d.length === 1);

  return (
    <div className="mt-7">
      <form onSubmit={handleSubmit} noValidate>
        <div
          className="grid grid-cols-6 gap-2 sm:gap-2.5"
          role="group"
          aria-label="Six digit OTP"
        >
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputRefs.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              autoComplete={idx === 0 ? "one-time-code" : "off"}
              aria-label={`OTP digit ${idx + 1}`}
              value={digit}
              disabled={isVerifying}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              onFocus={(e) => e.target.select()}
              className={`h-12 sm:h-14 w-full min-w-0 rounded-lg border text-center text-lg sm:text-xl font-bold text-slate-900 transition focus:outline-none focus:ring-2 disabled:bg-slate-50 ${
                error
                  ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                  : digit
                  ? "border-[#00a86b] bg-emerald-50/25 focus:border-[#00a86b] focus:ring-[#00a86b]/20"
                  : "border-slate-200 focus:border-[#00a86b] focus:ring-[#00a86b]/20"
              }`}
            />
          ))}
        </div>

        {error && (
          <p
            role="alert"
            className="mt-3 text-center text-xs sm:text-sm font-medium text-rose-600"
          >
            {error}
          </p>
        )}

        {statusMessage && !error && (
          <p
            role="status"
            className="mt-3 text-center text-xs sm:text-sm font-medium text-[#00a86b]"
          >
            {statusMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isVerifying || !isComplete}
          className="mt-6 w-full rounded-lg bg-[#00a86b] hover:bg-[#00925d] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed py-3.5 px-4 text-sm font-semibold tracking-wider text-white uppercase shadow-sm transition cursor-pointer flex items-center justify-center gap-2"
        >
          {isVerifying ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              <span>Verifying...</span>
            </>
          ) : (
            "VERIFY OTP"
          )}
        </button>
      </form>

      {/* Resend & Change email */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-slate-500">
        <button
          type="button"
          onClick={handleResendClick}
          disabled={secondsLeft > 0 || isResending}
          className="font-medium text-[#00a86b] hover:underline disabled:text-slate-400 disabled:no-underline disabled:cursor-not-allowed cursor-pointer"
        >
          {isResending
            ? "Resending..."
            : secondsLeft > 0
            ? `Resend OTP in ${secondsLeft}s`
            : "Resend OTP"}
        </button>

        {typeof onChangeEmail === "function" && (
          <button
            type="button"
            onClick={onChangeEmail}
            className="font-medium text-slate-600 hover:text-slate-900 transition cursor-pointer"
          >
            Change email
          </button>
        )}
      </div>
    </div>
  );
};

export default OtpBox;