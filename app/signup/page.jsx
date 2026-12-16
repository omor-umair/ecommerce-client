"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";

const Signup = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      // এখানে আপনার রেজিস্ট্রেশন API কল যুক্ত করতে পারেন
      router.push("/login");
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignUp = () => {
    // এখানে Google OAuth হ্যান্ডলার যুক্ত করতে পারেন
    console.log("Sign up with Google clicked");
  };

  return (
    <section className="relative min-h-[calc(90vh-80px)] w-full overflow-hidden bg-[#f9fbfa] flex items-center justify-center px-4 py-0 sm:py-0">
      {/* বাম দিকের গোল শেপ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-30 bottom-2 z-0 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#c2ebde] opacity-80"
      />

      {/* ডান দিকের গোল শেপ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-30 top-2 z-0 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#c2ebde] opacity-80"
      />
      

      {/* মূল রেজিস্ট্রেশন কার্ড */}
      <div className="relative z-10 w-full max-w-[400px] bg-white border border-gray-200/90 rounded-md px-6 py-8 sm:px-8 sm:py-9 shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
        <h1 className="text-lg sm:text-xl font-bold text-gray-900 text-center mb-6">
          Register with a new account
        </h1>

        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="sr-only">
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full h-11 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
            />
          </div>

          {/* Email Id */}
          <div>
            <label htmlFor="email" className="sr-only">
              Email Id
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email Id"
              value={formData.email}
              onChange={handleChange}
              className="w-full h-11 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-800 cursor-pointer"
            >
              {showPassword ? (
                <LuEyeOff className="w-4 h-4" />
              ) : (
                <LuEye className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* REGISTER Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 mt-1 rounded bg-[#00a878] hover:bg-[#009268] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            {isSubmitting ? "Registering..." : "REGISTER"}
          </button>
        </form>

        {/* Already have an account? Login */}
        <p className="mt-5 text-center text-xs text-gray-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#00a878] hover:underline"
          >
            Login
          </Link>
        </p>

        {/* Or continue with social account */}
        <p className="mt-4 text-center text-xs text-gray-600">
          Or continue with social account
        </p>

        {/* SIGN UP WITH GOOGLE */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          className="w-full h-11 mt-4 rounded bg-[#f3f4f6] hover:bg-gray-200/80 text-gray-800 text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
        >
          <FcGoogle className="w-4 h-4 shrink-0" />
          <span>SIGN UP WITH GOOGLE</span>
        </button>
      </div>
    </section>
  );
};

export default Signup;