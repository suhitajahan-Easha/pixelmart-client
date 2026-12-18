// "use client";

// import {
//   useRef,
//   useState,
//   type ChangeEvent,
//   type FormEvent,
// } from "react";
// import {
//   Camera,
//   FileText,
//   Loader2,
//   Mail,
//   Phone,
//   Save,
//   ShieldCheck,
//   UserRound,
// } from "lucide-react";
// import { toast } from "react-toastify";

// import { authClient } from "@/lib/auth-client";
// import { uploadImage } from "@/components/shared/imagebb";

// type ProfileUser = {
//   id: string;
//   name: string;
//   email: string;
//   image?: string | null;
//   phone?: string | null;
//   bio?: string | null;
//   role?: string | null;
//   status?: string | null;
// };

// export default function SellerProfilePage() {
//   const { data: session, isPending, refetch } = authClient.useSession();

//   if (isPending) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center bg-[#0B0B12] text-[#A1A1AA]">
//         Loading profile...
//       </div>
//     );
//   }

//   if (!session?.user) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center bg-[#0B0B12] px-4 text-center text-sm text-[#A1A1AA]">
//         Please sign in to view your profile.
//       </div>
//     );
//   }

//   return (
//     <SellerProfileForm
//       key={session.user.id}
//       user={session.user}
//       onSaved={refetch}
//     />
//   );
// }

// function SellerProfileForm({
//   user,
//   onSaved,
// }: {
//   user: ProfileUser;
//   onSaved: () => Promise<unknown>;
// }) {
//   const [name, setName] = useState(user.name ?? "");
//   const [phone, setPhone] = useState(user.phone ?? "");
//   const [bio, setBio] = useState(user.bio ?? "");
//   const [image, setImage] = useState(user.image ?? "");
//   const [uploading, setUploading] = useState(false);
//   const [saving, setSaving] = useState(false);

//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     try {
//       setUploading(true);
//       const url = await uploadImage(file);
//       setImage(url);
//       toast.success("Photo uploaded. Click Save Changes to apply.");
//     } catch (error) {
//       toast.error(
//         error instanceof Error ? error.message : "Failed to upload image."
//       );
//     } finally {
//       setUploading(false);
//       if (fileInputRef.current) fileInputRef.current.value = "";
//     }
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!name.trim()) {
//       toast.error("Display name is required.");
//       return;
//     }

//     try {
//       setSaving(true);

//       const { error } = await authClient.updateUser({
//         name: name.trim(),
//         image: image || null,
//         phone: phone.trim(),
//         bio: bio.trim(),
//       });

//       if (error) {
//         toast.error(error.message || "Failed to update profile.");
//         return;
//       }

//       await onSaved();
//       toast.success("Profile updated successfully!");
//     } catch {
//       toast.error("Something went wrong. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const role = user.role ?? "seller";
//   const status = user.status ?? "active";
//   const busy = saving || uploading;

//   return (
//     <div className="min-h-screen bg-[#0B0B12] p-4 text-white sm:p-6">
//       <div className="mx-auto max-w-3xl space-y-6">
//         {/* Header */}
//         <div>
//           <h1 className="text-2xl font-bold">My Profile</h1>
//           <p className="mt-1 text-sm text-[#A1A1AA]">
//             View and update your personal information.
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Avatar + Identity */}
//           <div className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
//             <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
//               <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#8B5CF6]/40 bg-[#2D1B69]">
//                 {image ? (
//                   <img
//                     src={image}
//                     alt={name || "Profile"}
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <UserRound size={40} className="text-[#C4B5FD]" />
//                 )}
//               </div>

//               <div className="min-w-0 flex-1">
//                 <h2 className="truncate text-xl font-semibold">
//                   {name || "Seller"}
//                 </h2>
//                 <p className="mt-1 truncate text-sm text-[#A1A1AA]">
//                   {user.email}
//                 </p>

//                 <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
//                   <span className="rounded-full bg-[#2D1B69] px-3 py-1 text-xs font-medium capitalize text-[#C4B5FD]">
//                     {role}
//                   </span>

//                   <span
//                     className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
//                       status === "active"
//                         ? "bg-green-500/10 text-green-400"
//                         : "bg-red-500/10 text-red-400"
//                     }`}
//                   >
//                     {status}
//                   </span>
//                 </div>

//                 <div className="mt-4">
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
//                     disabled={busy}
//                     className="inline-flex items-center gap-2 rounded-lg border border-[#8B5CF6]/40 bg-[#2D1B69] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#3B2580] disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     {uploading ? (
//                       <Loader2 size={16} className="animate-spin" />
//                     ) : (
//                       <Camera size={16} />
//                     )}
//                     {uploading ? "Uploading..." : "Change Photo"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Editable fields */}
//           <div className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
//             <h2 className="text-lg font-semibold">Profile Information</h2>
//             <p className="mt-1 text-sm text-[#71717A]">
//               Update your display name, phone number and bio.
//             </p>

//             <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
//               <div>
//                 <label
//                   htmlFor="name"
//                   className="mb-2 block text-sm font-medium text-[#D4D4DC]"
//                 >
//                   Display Name
//                 </label>

//                 <input
//                   id="name"
//                   type="text"
//                   required
//                   maxLength={80}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Enter your name"
//                   className="w-full rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="phone"
//                   className="mb-2 block text-sm font-medium text-[#D4D4DC]"
//                 >
//                   Phone
//                 </label>

//                 <div className="relative">
//                   <Phone
//                     size={16}
//                     className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A]"
//                   />

//                   <input
//                     id="phone"
//                     type="tel"
//                     maxLength={30}
//                     value={phone}
//                     onChange={(e) => setPhone(e.target.value)}
//                     placeholder="Enter your phone number"
//                     className="w-full rounded-lg border border-white/[0.08] bg-[#0B0B12] py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
//                   />
//                 </div>
//               </div>

//               <div className="sm:col-span-2">
//                 <label
//                   htmlFor="bio"
//                   className="mb-2 block text-sm font-medium text-[#D4D4DC]"
//                 >
//                   Bio
//                 </label>

//                 <textarea
//                   id="bio"
//                   rows={4}
//                   maxLength={500}
//                   value={bio}
//                   onChange={(e) => setBio(e.target.value)}
//                   placeholder="Tell us a little about yourself..."
//                   className="w-full resize-none rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
//                 />

//                 <p className="mt-1 text-right text-xs text-[#71717A]">
//                   {bio.length}/500
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Read-only account info */}
//           <div className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
//             <h2 className="text-lg font-semibold">Account Information</h2>
//             <p className="mt-1 text-sm text-[#71717A]">
//               These details are managed by the platform and cannot be changed.
//             </p>

//             <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
//               <div className="rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4">
//                 <div className="flex items-center gap-2 text-xs text-[#71717A]">
//                   <Mail size={14} />
//                   Email
//                 </div>
//                 <p className="mt-2 break-all text-sm text-white">
//                   {user.email}
//                 </p>
//               </div>

//               <div className="rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4">
//                 <div className="flex items-center gap-2 text-xs text-[#71717A]">
//                   <ShieldCheck size={14} />
//                   Role
//                 </div>
//                 <p className="mt-2 text-sm capitalize text-white">{role}</p>
//               </div>

//               <div className="rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4">
//                 <div className="flex items-center gap-2 text-xs text-[#71717A]">
//                   <FileText size={14} />
//                   Account Status
//                 </div>
//                 <p className="mt-2 text-sm capitalize text-white">{status}</p>
//               </div>
//             </div>
//           </div>

//           {/* Save */}
//           <div className="flex justify-end">
//             <button
//               type="submit"
//               disabled={busy}
//               className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
//             >
//               {saving ? (
//                 <Loader2 size={17} className="animate-spin" />
//               ) : (
//                 <Save size={17} />
//               )}
//               {saving ? "Saving..." : "Save Changes"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }



"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  Camera,
  FileText,
  Loader2,
  Mail,
  Phone,
  Save,
  ShieldCheck,
  UserRound,
  ExternalLink,
  Package,
} from "lucide-react";
import { toast } from "react-toastify";

import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/components/shared/imagebb";
import {
  getPublicSellerProfile,
  type PublicSellerProfile,
} from "@/services/user.service";
import ProductCard from "@/app/(main)/explore-product/ProductCard";

type ProfileUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  phone?: string | null;
  bio?: string | null;
  role?: string | null;
  status?: string | null;
};

export default function SellerProfilePage() {
  const { data: session, isPending, refetch } = authClient.useSession();

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#0B0B12] text-[#A1A1AA]">
        Loading profile...
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#0B0B12] px-4 text-center text-sm text-[#A1A1AA]">
        Please sign in to view your profile.
      </div>
    );
  }

  return (
    <SellerProfileForm
      key={session.user.id}
      user={session.user}
      onSaved={refetch}
    />
  );
}

function SellerProfileForm({
  user,
  onSaved,
}: {
  user: ProfileUser;
  onSaved: () => Promise<unknown>;
}) {
  const [name, setName] = useState(user.name ?? "");
  const [phone, setPhone] = useState(user.phone ?? "");
  const [bio, setBio] = useState(user.bio ?? "");
  const [image, setImage] = useState(user.image ?? "");

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Public seller products
  const [publicProfile, setPublicProfile] =
    useState<PublicSellerProfile | null>(null);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch public profile and approved products
  useEffect(() => {
    let isMounted = true;

    const fetchPublicProfile = async () => {
      try {
        setProductsLoading(true);
        setProductsError("");

        const data = await getPublicSellerProfile(user.id);

        if (isMounted) {
          setPublicProfile(data);
        }
      } catch (error) {
        if (isMounted) {
          setProductsError(
            error instanceof Error
              ? error.message
              : "Failed to load approved products."
          );
        }
      } finally {
        if (isMounted) {
          setProductsLoading(false);
        }
      }
    };

    fetchPublicProfile();

    return () => {
      isMounted = false;
    };
  }, [user.id]);

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const url = await uploadImage(file);
      setImage(url);
      toast.success("Photo uploaded. Click Save Changes to apply.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to upload image."
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Display name is required.");
      return;
    }

    try {
      setSaving(true);

      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: image || null,
        phone: phone.trim(),
        bio: bio.trim(),
      });

      if (error) {
        toast.error(error.message || "Failed to update profile.");
        return;
      }

      await onSaved();
      toast.success("Profile updated successfully!");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const role = user.role ?? "seller";
  const status = user.status ?? "active";
  const busy = saving || uploading;

  return (
    <div className="min-h-screen bg-[#0B0B12] p-4 text-white sm:p-6">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">My Profile</h1>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Manage your seller profile and view your public listings.
          </p>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Avatar + Identity */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#8B5CF6]/40 bg-[#2D1B69]">
                {image ? (
                  <img
                    src={image}
                    alt={name || "Profile"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={40} className="text-[#C4B5FD]" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="truncate text-xl font-semibold">
                  {name || "Seller"}
                </h2>

                <p className="mt-1 truncate text-sm text-[#A1A1AA]">
                  {user.email}
                </p>

                <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                  <span className="rounded-full bg-[#2D1B69] px-3 py-1 text-xs font-medium capitalize text-[#C4B5FD]">
                    {role}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                      status === "active"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {status}
                  </span>
                </div>

                <div className="mt-4">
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
                    disabled={busy}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#8B5CF6]/40 bg-[#2D1B69] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#3B2580] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {uploading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Camera size={16} />
                    )}
                    {uploading ? "Uploading..." : "Change Photo"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Editable fields */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Profile Information</h2>
            <p className="mt-1 text-sm text-[#71717A]">
              Update your display name, phone number and bio.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-[#D4D4DC]"
                >
                  Display Name
                </label>

                <input
                  id="name"
                  type="text"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-[#D4D4DC]"
                >
                  Phone
                </label>

                <div className="relative">
                  <Phone
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A]"
                  />

                  <input
                    id="phone"
                    type="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#0B0B12] py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="bio"
                  className="mb-2 block text-sm font-medium text-[#D4D4DC]"
                >
                  Bio
                </label>

                <textarea
                  id="bio"
                  rows={4}
                  maxLength={500}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us a little about yourself..."
                  className="w-full resize-none rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
                />

                <p className="mt-1 text-right text-xs text-[#71717A]">
                  {bio.length}/500
                </p>
              </div>
            </div>
          </div>

          {/* Read-only account info */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Account Information</h2>
            <p className="mt-1 text-sm text-[#71717A]">
              These details are managed by the platform and cannot be changed.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4">
                <div className="flex items-center gap-2 text-xs text-[#71717A]">
                  <Mail size={14} />
                  Email
                </div>
                <p className="mt-2 break-all text-sm text-white">
                  {user.email}
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4">
                <div className="flex items-center gap-2 text-xs text-[#71717A]">
                  <ShieldCheck size={14} />
                  Role
                </div>
                <p className="mt-2 text-sm capitalize text-white">{role}</p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4">
                <div className="flex items-center gap-2 text-xs text-[#71717A]">
                  <FileText size={14} />
                  Account Status
                </div>
                <p className="mt-2 text-sm capitalize text-white">{status}</p>
              </div>
            </div>
          </div>

          {/* Save */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {saving ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>

        {/* Public Profile Preview */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">Public Seller Profile</h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                This is how customers can see your seller information.
              </p>
            </div>

            <Link
              href={`/seller/${user.id}`}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#8B5CF6]/40 bg-[#2D1B69] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#3B2580]"
            >
              View Public Profile
              <ExternalLink size={16} />
            </Link>
          </div>

          <div className="mt-6 flex flex-col items-center gap-4 rounded-xl border border-white/[0.08] bg-[#0B0B12] p-5 text-center sm:flex-row sm:text-left">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#8B5CF6]/40 bg-[#2D1B69]">
              {image ? (
                <img
                  src={image}
                  alt={name || "Seller"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={32} className="text-[#C4B5FD]" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold">
                {name || "Seller"}
              </h3>

              <p className="mt-2 whitespace-pre-wrap break-words text-sm text-[#A1A1AA]">
                {bio || "No bio added yet."}
              </p>

              {phone && (
                <p className="mt-2 flex items-center justify-center gap-2 text-sm text-[#A1A1AA] sm:justify-start">
                  <Phone size={14} />
                  {phone}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Approved Products */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">My Approved Products</h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Products currently visible to marketplace customers.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#C4B5FD]">
              <Package size={17} />
              {publicProfile?.totalProducts ?? 0} Products
            </div>
          </div>

          {productsLoading ? (
            <div className="flex min-h-40 items-center justify-center gap-2 text-sm text-[#A1A1AA]">
              <Loader2 size={20} className="animate-spin" />
              Loading your products...
            </div>
          ) : productsError ? (
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6 text-center text-sm text-red-400">
              {productsError}
            </div>
          ) : !publicProfile?.products.length ? (
            <div className="rounded-xl border border-white/[0.08] bg-[#0B0B12] p-10 text-center">
              <Package size={32} className="mx-auto text-[#71717A]" />
              <h3 className="mt-3 font-medium text-white">
                No approved products yet
              </h3>
              <p className="mt-1 text-sm text-[#71717A]">
                Your approved products will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {publicProfile.products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
