
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { authClient } from "@/lib/auth-client";
// import {
//   submitSellerApplication,
//   getMySellerApplication,
//   type SellerApplication,
// } from "@/services/sellerApplication.service";

// export default function BecomeSellerPage() {
//   const { data: session, isPending: sessionLoading } =
//     authClient.useSession();

//   const userId = session?.user?.id;

//   const [application, setApplication] = useState<SellerApplication | null>(null);
//   const [storeName, setStoreName] = useState("");
//   const [storeDescription, setStoreDescription] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (!userId) {
//       if (!sessionLoading) setLoading(false);
//       return;
//     }
    

//     const fetchApplication = async () => {
//       try {
//         setLoading(true);
//         const response = await getMySellerApplication(userId);
//         setApplication(response.data);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Failed to load application");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchApplication();
//   }, [userId, sessionLoading]);

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!userId) return;

//     try {
//       setSubmitting(true);
//       setError("");

//       const response = await submitSellerApplication(userId, {
//         storeName,
//         storeDescription,
//       });

//       setApplication(response.data);
//       setStoreName("");
//       setStoreDescription("");
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Application submission failed");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const statusStyle = {
//     pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
//     approved: "bg-green-500/10 text-green-400 border-green-500/20",
//     rejected: "bg-red-500/10 text-red-400 border-red-500/20",
//   };

//   if (sessionLoading || loading) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center bg-[#0B0B12] text-gray-400">
//         Loading...
//       </div>
//     );
//   }

//   if (!userId) {
//     return (
//       <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-[#0B0B12] px-4 text-center text-white">
//         <h1 className="text-2xl font-bold">login required</h1>
//         <p className="text-gray-400">
//           Please login to apply for a seller account.
//         </p>
//         <Link
//           href="/login"
//           className="rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white hover:bg-purple-700"
//         >
//           logIn
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-[#0B0B12] px-4 py-10 text-white sm:px-6">
//       <div className="mx-auto max-w-3xl">
//         <div className="rounded-2xl border border-white/[0.08] bg-[#151522] p-6 sm:p-8">
//           <h1 className="text-2xl font-bold sm:text-3xl">
//             Become a Seller
//           </h1>
//           <p className="mt-2 text-sm text-gray-400">
//             Apply to start selling your digital products on PixelMart.
//           </p>

//           {error && (
//             <div className="mt-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
//               {error}
//             </div>
//           )}

//           {application && application.status !== "rejected" ? (
//             <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#0B0B12] p-5">
//               <div className="flex flex-wrap items-center justify-between gap-3">
//                 <h2 className="text-lg font-semibold">Application Status</h2>
//                 <span
//                   className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${statusStyle[application.status]}`}
//                 >
//                   {application.status}
//                 </span>
//               </div>

//               <div className="mt-5 space-y-3 text-sm">
//                 <p>
//                   <span className="text-gray-400">Store Name:</span>{" "}
//                   {application.storeName}
//                 </p>
//                 <p>
//                   <span className="text-gray-400">Description:</span>{" "}
//                   {application.storeDescription}
//                 </p>
//                 <p>
//                   <span className="text-gray-400">Submitted:</span>{" "}
//                   {new Date(application.createdAt).toLocaleDateString()}
//                 </p>
//               </div>

//               {application.status === "pending" && (
//                 <p className="mt-5 text-sm text-yellow-400">
//                   Your application is under review. Please wait for admin approval.
//                 </p>
//               )}

//               {application.status === "approved" && (
//                 <div className="mt-5">
//                   <p className="text-sm text-green-400">
//                     Congratulations! Your seller application has been approved.
//                   </p>
//                   <Link
//                     href="/dashboard/seller"
//                     className="mt-4 inline-block rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-medium hover:bg-purple-700"
//                   >
//                     Go to Seller Dashboard
//                   </Link>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <>
//               {application?.status === "rejected" && (
//                 <div className="mt-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4">
//                   <p className="font-medium text-red-400">
//                     Your previous application was rejected.
//                   </p>
//                   {application.rejectionReason && (
//                     <p className="mt-2 text-sm text-gray-300">
//                       Reason: {application.rejectionReason}
//                     </p>
//                   )}
//                   <p className="mt-2 text-sm text-gray-400">
//                     You can submit a new application below.
//                   </p>
//                 </div>
//               )}

//               <form onSubmit={handleSubmit} className="mt-8 space-y-5">
//                 <div>
//                   <label className="mb-2 block text-sm font-medium">
//                     Store Name
//                   </label>
//                   <input
//                     type="text"
//                     value={storeName}
//                     onChange={(e) => setStoreName(e.target.value)}
//                     placeholder="Enter your store name"
//                     required
//                     maxLength={100}
//                     className="w-full rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-sm outline-none focus:border-[#8B5CF6]"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm font-medium">
//                     Store Description
//                   </label>
//                   <textarea
//                     value={storeDescription}
//                     onChange={(e) => setStoreDescription(e.target.value)}
//                     placeholder="Describe your store and the digital products you plan to sell"
//                     required
//                     maxLength={1000}
//                     rows={5}
//                     className="w-full resize-none rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-sm outline-none focus:border-[#8B5CF6]"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="w-full rounded-lg bg-[#8B5CF6] px-5 py-3 font-medium text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {submitting ? "Submitting..." : "Submit Application"}
//                 </button>
//               </form>
//             </>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import {
  submitSellerApplication,
  getMySellerApplication,
  type SellerApplication,
} from "@/services/sellerApplication.service";

export default function BecomeSellerPage() {
  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const userId = session?.user?.id;

  const [application, setApplication] = useState<SellerApplication | null>(null);
  const [storeName, setStoreName] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) {
      if (!sessionLoading) setLoading(false);
      return;
    }

    const fetchApplication = async () => {
      try {
        setLoading(true);
        const response = await getMySellerApplication(userId);
        setApplication(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load application");
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [userId, sessionLoading]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!userId) return;

    try {
      setSubmitting(true);
      setError("");

      const response = await submitSellerApplication(userId, {
        storeName,
        storeDescription,
      });

      setApplication(response.data);
      setStoreName("");
      setStoreDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Application submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  const statusStyle = {
    pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    approved: "bg-green-500/10 text-green-400 border-green-500/20",
    rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#0B0B12] text-gray-400">
        Loading...
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-[#0B0B12] px-4 text-center text-white">
        <h1 className="text-2xl font-bold">login required</h1>
        <p className="text-gray-400">
          Please login to apply for a seller account.
        </p>
        <Link
          href="/login"
          className="rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white hover:bg-purple-700"
        >
          logIn
        </Link>
      </div>
    );
  }

  // Already a seller
  if (session.user.role === "seller") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0B0B12] px-4 text-center text-white">
        <h1 className="text-2xl font-bold">You are already a Seller!</h1>
        <p className="mt-2 text-gray-400">
          You already have a seller account on PixelMart.
        </p>
        <Link
          href="/dashboard/seller"
          className="mt-5 rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white hover:bg-purple-700"
        >
          Go to Seller Dashboard
        </Link>
      </div>
    );
  }

  // Admin cannot apply
  if (session.user.role === "admin") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0B0B12] px-4 text-center text-white">
        <h1 className="text-2xl font-bold">You are an Admin!</h1>
        <p className="mt-2 text-gray-400">
          Admin accounts cannot apply for seller accounts.
        </p>
        <Link
          href="/dashboard/admin"
          className="mt-5 rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white hover:bg-purple-700"
        >
          Go to Admin Dashboard
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0B12] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-white/[0.08] bg-[#151522] p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Become a Seller
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Apply to start selling your digital products on PixelMart.
          </p>

          {error && (
            <div className="mt-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {application && application.status !== "rejected" ? (
            <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#0B0B12] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">Application Status</h2>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${statusStyle[application.status]}`}
                >
                  {application.status}
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <p>
                  <span className="text-gray-400">Store Name:</span>{" "}
                  {application.storeName}
                </p>
                <p>
                  <span className="text-gray-400">Description:</span>{" "}
                  {application.storeDescription}
                </p>
                <p>
                  <span className="text-gray-400">Submitted:</span>{" "}
                  {new Date(application.createdAt).toLocaleDateString()}
                </p>
              </div>

              {application.status === "pending" && (
                <p className="mt-5 text-sm text-yellow-400">
                  Your application is under review. Please wait for admin approval.
                </p>
              )}

              {application.status === "approved" && (
                <div className="mt-5">
                  <p className="text-sm text-green-400">
                    Congratulations! Your seller application has been approved.
                  </p>
                  <Link
                    href="/dashboard/seller"
                    className="mt-4 inline-block rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-medium hover:bg-purple-700"
                  >
                    Go to Seller Dashboard
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <>
              {application?.status === "rejected" && (
                <div className="mt-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4">
                  <p className="font-medium text-red-400">
                    Your previous application was rejected.
                  </p>
                  {application.rejectionReason && (
                    <p className="mt-2 text-sm text-gray-300">
                      Reason: {application.rejectionReason}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-gray-400">
                    You can submit a new application below.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Store Name
                  </label>
                  <input
                    type="text"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    placeholder="Enter your store name"
                    required
                    maxLength={100}
                    className="w-full rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-sm outline-none focus:border-[#8B5CF6]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Store Description
                  </label>
                  <textarea
                    value={storeDescription}
                    onChange={(e) => setStoreDescription(e.target.value)}
                    placeholder="Describe your store and the digital products you plan to sell"
                    required
                    maxLength={1000}
                    rows={5}
                    className="w-full resize-none rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-sm outline-none focus:border-[#8B5CF6]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-[#8B5CF6] px-5 py-3 font-medium text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

