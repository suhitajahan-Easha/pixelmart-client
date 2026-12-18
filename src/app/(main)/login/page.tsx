
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

export default function LoginPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const email = (formData.get("email") as string).trim();
    const password = formData.get("password") as string;

    setLoading(true);

    try {
      const { data, error } = await authClient.signIn.email({
        email,
        password,
        rememberMe,
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      // const role = data?.user?.role ?? "buyer";
      // const dashboardPath =
      //   role === "admin"
      //     ? "/dashboard/admin"
      //     : role === "seller"
      //       ? "/dashboard/seller"
      //       : "/dashboard/buyer";

      // toast.success("Login successful!");
      // router.replace(dashboardPath);
      // router.refresh();
     const role = data?.user?.role ?? "buyer";

     const dashboardPath =
       role === "admin"
         ? "/dashboard/admin"
         : role === "seller"
           ? "/dashboard/seller"
           : "/dashboard/buyer";

     const callbackURL = new URLSearchParams(window.location.search).get(
       "callbackURL",
     );

     const redirectPath =
       callbackURL?.startsWith("/") && !callbackURL.startsWith("//")
         ? callbackURL
         : dashboardPath;

     toast.success("Login successful!");
     router.replace(redirectPath);
     router.refresh();

    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#0B0B12] px-4 py-12 sm:px-6">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#38304D] bg-[#151522] shadow-xl shadow-black/20">

        {/* Welcome Header */}
        <div className="bg-[#201936] px-6 py-8 sm:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
            Welcome Back
          </p>

          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            Good to see you again.
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-300">
            Your next creative discovery is just one step away.
          </p>
        </div>

        {/* Login Form */}
        <div className="px-6 py-8 sm:px-8">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-white">
              Sign in to PixelMart
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Access your account and continue where you left off.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                autoComplete="email"
                className="w-full rounded-lg border border-[#333344] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-[#333344] bg-[#0B0B12] px-4 py-3 pr-16 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-[#C4B5FD] hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-400">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 accent-[#8B5CF6]"
                />
                Remember me
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#8B5CF6] py-3.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing In..." : "Sign In →"}
            </button>
          </form>

          {/* Register Link */}
          <p className="mt-7 text-center text-sm text-gray-400">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#C4B5FD] transition hover:text-white"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
