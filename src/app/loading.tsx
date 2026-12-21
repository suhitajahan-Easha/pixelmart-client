import Link from "next/link";
import { Package } from "lucide-react";

const Loading = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0B12] px-4">
      {/* PixelMart Logo */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2D1B69]">
          <Package size={26} className="text-[#C4B5FD]" />
        </div>

        <h1 className="text-2xl font-bold text-white">
          Pixel<span className="text-[#8B5CF6]">Mart</span>
        </h1>
      </div>

      {/* Loading Text */}
      <p className="mt-6 text-center text-sm text-[#A1A1AA]">
        Your creative marketplace is loading...
      </p>

      {/* Loading Progress */}
      <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-[#292536]">
        <div className="h-full w-2/3 animate-pulse rounded-full bg-[#8B5CF6]" />
      </div>

      <p className="mt-3 text-xs text-[#71717A]">
        Please wait a moment
      </p>

      {/* Back to Home */}
      <Link
        href="/"
        className="mt-8 rounded-lg border border-white/10 px-5 py-2 text-sm font-medium text-[#C4B5FD] transition hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/10"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default Loading;