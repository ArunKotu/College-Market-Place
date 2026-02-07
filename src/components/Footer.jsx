import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-10 text-center">

        {/* Brand */}
        <h3 className="text-lg font-semibold text-white">
          Campus<span className="font-bold">Market</span>
        </h3>

        {/* Tagline */}
        <p className="mt-2 text-sm text-gray-400">
          A student-first marketplace powered by AI
        </p>

        {/* Divider */}
        <div className="my-6 h-px bg-white/10"></div>

        {/* Copyright */}
        <p className="text-xs text-gray-500">
          © 2026 CampusMarket. Built for students.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
