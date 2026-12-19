import Link from "next/link";

const Loading = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0B12] px-4">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-[#2D1B69] border-t-[#8B5CF6]"></div>

      <h2 className="mt-6 text-xl font-bold text-white">
        Loading PixelMart...
      </h2>

      <p className="mt-2 text-center text-sm text-[#A1A1AA]">
        Please wait while we prepare your page.
      </p>

      <div className="mt-8 w-full max-w-sm space-y-3">
        <div className="h-4 animate-pulse rounded bg-[#151522]"></div>
        <div className="h-4 w-3/4 animate-pulse rounded bg-[#151522]"></div>
        <div className="h-24 animate-pulse rounded-lg bg-[#151522]"></div>
      </div>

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