import Link from "next/link";
import { PackageX, House } from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0B12] px-4 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-[#2D1B69]/30">
        <PackageX size={55} className="text-[#A78BFA]" />
      </div>

      <h1 className="text-7xl font-extrabold text-[#8B5CF6] sm:text-8xl">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
        Oops! Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-[#A1A1AA] sm:text-base">
        The page you are looking for might have been removed, renamed, or is
        temporarily unavailable.
      </p>

      <Link
        href="/"
        className="mt-8 flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-6 py-3 font-semibold text-white transition hover:bg-[#7C3AED]"
      >
        <House size={19} />
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;