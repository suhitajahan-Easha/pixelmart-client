
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

export default function RegisterPage() {
  const router = useRouter();

  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors([]);

    const formData = new FormData(e.currentTarget);

    const name = (formData.get("name") as string).trim();
    const email = (formData.get("email") as string).trim();
    const password = formData.get("password") as string;

    const passwordErrors: string[] = [];

    if (password.length < 6) {
      passwordErrors.push("Password must be at least 6 characters.");
    }

    if (!/[A-Z]/.test(password)) {
      passwordErrors.push("Password must contain an uppercase letter.");
    }

    if (!/[a-z]/.test(password)) {
      passwordErrors.push("Password must contain a lowercase letter.");
    }

    if (passwordErrors.length > 0) {
      setErrors(passwordErrors);
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        callbackURL: "/login",
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success("Account created successfully!");
      router.push("/login");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B12] px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-4xl space-y-8">

        {/* Editorial Header */}
        <div className="rounded-2xl border border-[#38304D] bg-[#201936] p-6 sm:p-10 lg:p-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
            A New Way to Create
          </p>

          <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Ideas deserve a place to{" "}
            <span className="text-[#A78BFA]">grow.</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
            Join a digital marketplace where creativity meets opportunity.
            Discover digital products and start your creative journey with
            PixelMart.
          </p>
        </div>

        {/* Registration Form */}
        <div className="mx-auto max-w-2xl px-1 sm:px-4">
          <div className="mb-7">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#A78BFA]">
              Get Started
            </p>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Fill in your details to join the PixelMart community.
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-5">

            {/* Name and Email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-[#333344] bg-[#151522] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
                />
              </div>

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
                  className="w-full rounded-lg border border-[#333344] bg-[#151522] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                maxLength={128}
                placeholder="Create a password"
                className="w-full rounded-lg border border-[#333344] bg-[#151522] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
              />

              <p className="mt-2 text-xs leading-5 text-gray-400">
                Minimum 6 characters, including at least one uppercase and
                one lowercase letter.
              </p>

              {errors.map((error, index) => (
                <p key={index} className="mt-1 text-xs text-red-400">
                  {error}
                </p>
              ))}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#8B5CF6] py-3.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>
          </form>

          {/* Login Link */}
          <p className="mt-7 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#C4B5FD] transition hover:text-white"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
