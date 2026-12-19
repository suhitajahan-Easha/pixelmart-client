"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw, House } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage = ({ reset }: ErrorProps) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0B12] px-4 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-yellow-500/10">
        <AlertTriangle size={55} className="text-yellow-400" />
      </div>

      <h1 className="text-3xl font-bold text-white sm:text-4xl">
        Something Went Wrong!
      </h1>

      <p className="mt-3 max-w-md text-sm leading-6 text-[#A1A1AA] sm:text-base">
        Sorry, we couldn't load this page. An unexpected error occurred.
        Please try again.
      </p>

      <button
        onClick={reset}
        className="mt-8 flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-6 py-3 font-semibold text-white transition hover:bg-[#7C3AED]"
      >
        <RefreshCw size={18} />
        Try Again
      </button>

      <Link
        href="/"
        className="mt-4 flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 font-semibold text-[#C4B5FD] transition hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/10"
      >
        <House size={18} />
        Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;