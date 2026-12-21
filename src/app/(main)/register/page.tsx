
// "use client";

// import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { Camera, Loader2, UserRound, X } from "lucide-react";
// import { authClient } from "@/lib/auth-client";
// import { uploadImage } from "@/components/shared/imagebb";
// import { toast } from "react-toastify";

// export default function RegisterPage() {
//   const router = useRouter();

//   const [errors, setErrors] = useState<string[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [image, setImage] = useState("");
//   const [uploading, setUploading] = useState(false);

//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     try {
//       setUploading(true);
//       const url = await uploadImage(file);
//       setImage(url);
//       toast.success("Profile photo uploaded.");
//     } catch (error) {
//       toast.error(
//         error instanceof Error ? error.message : "Failed to upload image."
//       );
//     } finally {
//       setUploading(false);
//       if (fileInputRef.current) fileInputRef.current.value = "";
//     }
//   };

//   const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setErrors([]);

//     const formData = new FormData(e.currentTarget);

//     const name = (formData.get("name") as string).trim();
//     const email = (formData.get("email") as string).trim();
//     const password = formData.get("password") as string;

//     const passwordErrors: string[] = [];

//     if (password.length < 6) {
//       passwordErrors.push("Password must be at least 6 characters.");
//     }

//     if (!/[A-Z]/.test(password)) {
//       passwordErrors.push("Password must contain an uppercase letter.");
//     }

//     if (!/[a-z]/.test(password)) {
//       passwordErrors.push("Password must contain a lowercase letter.");
//     }

//     if (passwordErrors.length > 0) {
//       setErrors(passwordErrors);
//       return;
//     }

//     setLoading(true);

//     try {
//       const { error } = await authClient.signUp.email({
//         name,
//         email,
//         password,
//         image: image || undefined,
//         callbackURL: "/login",
//       });

//       if (error) {
//         toast.error(error.message);
//         return;
//       }

//       toast.success("Account created successfully!");
//       router.push("/login");
//     } catch {
//       toast.error("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#0B0B12] px-4 py-10 sm:px-6 lg:py-14">
//       <div className="mx-auto max-w-4xl space-y-8">

//         {/* Editorial Header */}
//         <div className="rounded-2xl border border-[#38304D] bg-[#201936] p-6 sm:p-10 lg:p-12">
//           <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
//             A New Way to Create
//           </p>

//           <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
//             Ideas deserve a place to{" "}
//             <span className="text-[#A78BFA]">grow.</span>
//           </h1>

//           <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
//             Join a digital marketplace where creativity meets opportunity.
//             Discover digital products and start your creative journey with
//             PixelMart.
//           </p>
//         </div>

//         {/* Registration Form */}
//         <div className="mx-auto max-w-2xl px-1 sm:px-4">
//           <div className="mb-7">
//             <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#A78BFA]">
//               Get Started
//             </p>

//             <h2 className="text-2xl font-bold text-white sm:text-3xl">
//               Create your account
//             </h2>

//             <p className="mt-2 text-sm text-gray-400">
//               Fill in your details to join the PixelMart community.
//             </p>
//           </div>

//           <form onSubmit={handleSignUp} className="space-y-5">

//             {/* Profile Photo (optional) */}
//             <div className="flex flex-col items-center gap-3 sm:flex-row">
//               <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#8B5CF6]/40 bg-[#2D1B69]">
//                 {image ? (
//                   <img
//                     src={image}
//                     alt="Profile preview"
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <UserRound size={32} className="text-[#C4B5FD]" />
//                 )}
//               </div>

//               <div className="text-center sm:text-left">
//                 <p className="text-sm font-medium text-gray-200">
//                   Profile Photo{" "}
//                   <span className="font-normal text-gray-500">(optional)</span>
//                 </p>
//                 <p className="mt-1 text-xs text-gray-400">
//                   Upload an image up to 5MB.
//                 </p>

//                 <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
//                   <input
//                     ref={fileInputRef}
//                     type="file"
//                     accept="image/*"
//                     onChange={handleImageChange}
//                     className="hidden"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => fileInputRef.current?.click()}
//                     disabled={uploading || loading}
//                     className="inline-flex items-center gap-2 rounded-lg border border-[#8B5CF6]/40 bg-[#2D1B69] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#3B2580] disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     {uploading ? (
//                       <Loader2 size={14} className="animate-spin" />
//                     ) : (
//                       <Camera size={14} />
//                     )}
//                     {uploading
//                       ? "Uploading..."
//                       : image
//                         ? "Change Photo"
//                         : "Choose Photo"}
//                   </button>

//                   {image && (
//                     <button
//                       type="button"
//                       onClick={() => setImage("")}
//                       disabled={uploading || loading}
//                       className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-gray-300 transition hover:bg-white/[0.1] disabled:cursor-not-allowed disabled:opacity-60"
//                     >
//                       <X size={14} />
//                       Remove
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Name and Email */}
//             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//               <div>
//                 <label
//                   htmlFor="name"
//                   className="mb-2 block text-sm font-medium text-gray-200"
//                 >
//                   Full Name
//                 </label>

//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   required
//                   placeholder="Enter your full name"
//                   className="w-full rounded-lg border border-[#333344] bg-[#151522] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="email"
//                   className="mb-2 block text-sm font-medium text-gray-200"
//                 >
//                   Email Address
//                 </label>

//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   required
//                   placeholder="Enter your email"
//                   className="w-full rounded-lg border border-[#333344] bg-[#151522] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label
//                 htmlFor="password"
//                 className="mb-2 block text-sm font-medium text-gray-200"
//               >
//                 Password
//               </label>

//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 required
//                 minLength={6}
//                 maxLength={128}
//                 placeholder="Create a password"
//                 className="w-full rounded-lg border border-[#333344] bg-[#151522] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
//               />

//               <p className="mt-2 text-xs leading-5 text-gray-400">
//                 Minimum 6 characters, including at least one uppercase and
//                 one lowercase letter.
//               </p>

//               {errors.map((error, index) => (
//                 <p key={index} className="mt-1 text-xs text-red-400">
//                   {error}
//                 </p>
//               ))}
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading || uploading}
//               className="w-full rounded-lg bg-[#8B5CF6] py-3.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {loading
//                 ? "Creating Account..."
//                 : uploading
//                   ? "Uploading Image..."
//                   : "Create Account →"}
//             </button>
//           </form>

//           {/* Login Link */}
//           <p className="mt-7 text-center text-sm text-gray-400">
//             Already have an account?{" "}
//             <Link
//               href="/login"
//               className="font-semibold text-[#C4B5FD] transition hover:text-white"
//             >
//               Login
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Camera, Loader2, UserRound, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/components/shared/imagebb";
import { toast } from "react-toastify";

export default function RegisterPage() {
  const router = useRouter();

  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const url = await uploadImage(file);
      setImage(url);
      setPhotoError("");
      toast.success("Profile photo uploaded.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to upload image."
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors([]);

    const formData = new FormData(e.currentTarget);

    const name = (formData.get("name") as string).trim();
    const email = (formData.get("email") as string).trim();
    const password = formData.get("password") as string;

    if (!image) {
      const message = "Profile photo is required.";
      setPhotoError(message);
      toast.error(message);
      return;
    }

    setPhotoError("");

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
        image: image || undefined,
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

  // Google Sign Up / Sign In
  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard/buyer",
      });
    } catch {
      toast.error("Google sign in failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B12] px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Editorial Header */}
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#38304D] bg-[#201936] p-5 sm:p-6 lg:p-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#C4B5FD] sm:text-sm">
            A New Way to Create
          </p>

          <h1 className="max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl">
            Ideas deserve a place to{" "}
            <span className="text-[#A78BFA]">grow.</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-gray-300">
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
            {/* Profile Photo */}
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#8B5CF6]/40 bg-[#2D1B69]">
                {image ? (
                  <img
                    src={image}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={32} className="text-[#C4B5FD]" />
                )}
              </div>

              <div className="text-center sm:text-left">
                <p className="text-sm font-medium text-gray-200">
                  Profile Photo <span className="text-red-400">*</span>
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Upload an image up to 5MB. Required for registration.
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading || loading}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#8B5CF6]/40 bg-[#2D1B69] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#3B2580] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {uploading ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Camera size={14} />
                    )}

                    {uploading
                      ? "Uploading..."
                      : image
                        ? "Change Photo"
                        : "Choose Photo"}
                  </button>

                  {image && (
                    <button
                      type="button"
                      onClick={() => {
                        setImage("");
                        setPhotoError("");
                      }}
                      disabled={uploading || loading}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-gray-300 transition hover:bg-white/[0.1] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <X size={14} />
                      Remove
                    </button>
                  )}
                </div>

                {photoError && (
                  <p className="mt-2 text-xs text-red-400">{photoError}</p>
                )}
              </div>
            </div>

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
                Minimum 6 characters, including at least one uppercase and one
                lowercase letter.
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
              disabled={loading || uploading}
              className="w-full rounded-lg bg-[#8B5CF6] py-3.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Creating Account..."
                : uploading
                  ? "Uploading Image..."
                  : "Create Account →"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-gray-500">OR</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Google Sign In */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading || uploading}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#333344] bg-[#151522] py-3.5 text-sm font-semibold text-white transition hover:border-[#8B5CF6]/50 hover:bg-[#1D1D2D] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="h-5 w-5 shrink-0"
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.64 5.94c4.46-4.13 7.13-10.22 7.13-17.59z"
              />
              <path
                fill="#FBBC05"
                d="M10.54 28.59A14.4 14.4 0 0 1 9.5 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.98-6.19z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.91-5.86l-7.64-5.94c-2.13 1.43-4.86 2.28-8.27 2.28-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48z"
              />
            </svg>

            Continue with Google
          </button>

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
