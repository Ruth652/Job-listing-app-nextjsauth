"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-white">
      <h1 className="text-3xl font-bold text-gray-800">Welcome</h1>

      <div className="flex gap-4">
        <Link
          href="/signup"
          className="bg-indigo-700 text-white px-5 py-2.5 text-base font-semibold rounded-lg hover:bg-indigo-800 transition-colors duration-200"
        >
          Sign Up
        </Link>
        <Link
          href="/login"
          className="bg-gray-200 text-gray-800 px-5 py-2.5 text-base font-semibold rounded-lg hover:bg-gray-300 transition-colors duration-200"
        >
          Log In
        </Link>
        <Link
          href="/JobList"
          className="bg-gray-100 text-gray-700 px-5 py-2.5 text-base font-medium rounded-lg hover:bg-gray-200 transition-colors duration-200"
        >
          Skip
        </Link>
      </div>
    </div>
  );
}
