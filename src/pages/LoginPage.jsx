import React from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Fake login success (hackathon-safe)
    navigate("/items");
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
            Welcome Back
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Login to your CampusMarket account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Email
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

          {/* Actions */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-300">
              <input type="checkbox" className="accent-white" />
              Remember me
            </label>

            <button
              type="button"
              className="text-gray-300 hover:text-white"
            >
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-white py-3 text-sm font-medium text-black hover:bg-gray-200 transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="text-white hover:underline"
          >
            Sign up
          </button>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
