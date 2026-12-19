
import Link from "next/link";
import { ShieldAlert, House } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B0B12] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#151522] p-8 text-center shadow-2xl sm:p-10">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#A78BFA] transition hover:text-[#C4B5FD]"
        >
          <House size={16} />
          Back to Home
        </Link>

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-500/10">
          <ShieldAlert size={42} className="text-red-400" />
        </div>

        <h1 className="mb-3 text-3xl font-bold text-white">
          Access Forbidden
        </h1>

        <p className="mb-8 text-sm leading-6 text-[#A1A1AA]">
          You don't have permission to access this page. Please return to your
          dashboard or go back home.
        </p>

        <Link
          href="/"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B5CF6] px-5 py-3 font-semibold text-white transition hover:bg-[#7C3AED]"
        >
          <House size={18} />
          Back to Home
        </Link>

        <p className="mt-6 text-xs text-[#71717A]">
          PixelMart · Secure Access
        </p>
      </div>
    </div>
  );
}
