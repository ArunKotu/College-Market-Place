import React from "react";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // Fake signup success
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center px-4">

      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-br from-black via-black to-gray-900"></div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 p-8 shadow-xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-white">
            Create Account
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Join your campus marketplace
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSignup} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Arun Kumar"
              required
              className="w-full rounded-xl bg-white/20 px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-white/40"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              College Email
            </label>
            <input
              type="email"
              placeholder="student@college.edu"
              required
              className="w-full rounded-xl bg-white/20 px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-white/40"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="w-full rounded-xl bg-white/20 px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-white/40"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="w-full rounded-xl bg-white/20 px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-white/40"
            />
          </div>

          {/* Terms */}
          <label className="flex items-start gap-2 text-sm text-gray-300">
            <input type="checkbox" required className="mt-1 accent-white" />
            <span>
              I agree to the{" "}
              <span className="text-white underline cursor-pointer">
                Terms & Conditions
              </span>
            </span>
          </label>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-white py-3 text-sm font-medium text-black hover:bg-gray-200 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-white hover:underline"
          >
            Login
          </button>
        </p>

      </div>
    </div>
  );
};

export default SignupPage;
