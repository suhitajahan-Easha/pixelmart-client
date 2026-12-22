
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import {
  getAllSellerApplications,
  approveSellerApplication,
  rejectSellerApplication,
  type AdminSellerApplication,
  type SellerApplicationStatus,
} from "@/services/sellerApplication.service";

type FilterStatus = "all" | SellerApplicationStatus;

export default function SellerApplicationsPage() {
  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const adminId = session?.user?.id;

  const [applications, setApplications] = useState<AdminSellerApplication[]>([]);
  const [selectedApplication, setSelectedApplication] =
    useState<AdminSellerApplication | null>(null);

  const [filter, setFilter] = useState<FilterStatus>("all");
  const [rejectionReason, setRejectionReason] = useState("");
  const [showRejectForm, setShowRejectForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    if (!adminId) return;

    try {
      setLoading(true);
      setError("");

      const response = await getAllSellerApplications(adminId);
      setApplications(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load seller applications"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!sessionLoading && adminId) {
      fetchApplications();
    } else if (!sessionLoading && !adminId) {
      setLoading(false);
    }
  }, [adminId, sessionLoading]);

  const handleApprove = async () => {
    if (!selectedApplication || !adminId) return;

    try {
      setActionLoading(true);
      setError("");

      await approveSellerApplication(selectedApplication._id, adminId);

      setApplications((previous) =>
        previous.map((application) =>
          application._id === selectedApplication._id
            ? { ...application, status: "approved" }
            : application
        )
      );

      setSelectedApplication(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Approval failed");
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!selectedApplication || !adminId || !rejectionReason.trim()) return;

    try {
      setActionLoading(true);
      setError("");

      await rejectSellerApplication(
        selectedApplication._id,
        adminId,
        rejectionReason
      );

      setApplications((previous) =>
        previous.map((application) =>
          application._id === selectedApplication._id
            ? {
                ...application,
                status: "rejected",
                rejectionReason: rejectionReason.trim(),
              }
            : application
        )
      );

      setSelectedApplication(null);
      setShowRejectForm(false);
      setRejectionReason("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Rejection failed");
    } finally {
      setActionLoading(false);
    }
  };

  const filteredApplications = applications.filter(
    (application) => filter === "all" || application.status === filter
  );

  const statusStyle: Record<SellerApplicationStatus, string> = {
    pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    approved: "bg-green-500/10 text-green-400 border-green-500/20",
    rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[100vh] items-center justify-center text-gray-400">
        Loading seller applications...
      </div>
    );
  }

  if (!adminId) {
    return (
      <div className="p-6 text-center text-gray-400">
        Please sign in with an admin account to view applications.
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6">
      <Link
        href="/dashboard/admin"
        className="inline-block text-sm text-gray-400 hover:text-[#C4B5FD]"
      >
        ← Back to Dashboard
      </Link>

      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Seller Applications
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Review and manage users who want to become sellers.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Application Statistics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total", value: applications.length },
          {
            label: "Pending",
            value: applications.filter((a) => a.status === "pending").length,
          },
          {
            label: "Approved",
            value: applications.filter((a) => a.status === "approved").length,
          },
          {
            label: "Rejected",
            value: applications.filter((a) => a.status === "rejected").length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/[0.08] bg-[#151522] p-4"
          >
            <p className="text-sm text-[#A1A1AA]">{item.label}</p>
            <h2 className="mt-2 text-2xl font-bold">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "approved", "rejected"] as FilterStatus[]).map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
                filter === status
                  ? "bg-[#8B5CF6] text-white"
                  : "border border-white/[0.08] bg-[#151522] text-gray-400 hover:text-white"
              }`}
            >
              {status}
            </button>
          )
        )}
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b border-white/[0.08] text-[#A1A1AA]">
              <tr>
                <th className="px-5 py-4 font-medium">Applicant</th>
                <th className="px-5 py-4 font-medium">Store Name</th>
                <th className="px-5 py-4 font-medium">Submitted</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.06]">
              {filteredApplications.map((application) => (
                <tr key={application._id} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-4">
                    <p className="font-medium">
                      {application.applicant?.name || "Unknown"}
                    </p>
                    <p className="mt-1 text-xs text-[#71717A]">
                      {application.applicant?.email || "No email"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    {application.storeName}
                  </td>

                  <td className="px-5 py-4 text-[#A1A1AA]">
                    {new Date(application.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${statusStyle[application.status]}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => {
                        setSelectedApplication(application);
                        setShowRejectForm(false);
                        setRejectionReason("");
                      }}
                      className="rounded-lg border border-[#8B5CF6]/40 px-3 py-2 text-xs font-medium text-[#C4B5FD] hover:bg-[#8B5CF6]/10"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-gray-500">
                    No {filter === "all" ? "" : filter} applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#151522] p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Review Application</h2>
              <button
                onClick={() => setSelectedApplication(null)}
                className="text-xl text-gray-400 hover:text-white"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm">
              <div>
                <p className="text-[#71717A]">Applicant Name</p>
                <p className="mt-1 font-medium">
                  {selectedApplication.applicant?.name || "Unknown"}
                </p>
              </div>

              <div>
                <p className="text-[#71717A]">Email</p>
                <p className="mt-1 font-medium">
                  {selectedApplication.applicant?.email || "No email"}
                </p>
              </div>

              <div>
                <p className="text-[#71717A]">Store Name</p>
                <p className="mt-1 font-medium">
                  {selectedApplication.storeName}
                </p>
              </div>

              <div>
                <p className="text-[#71717A]">Store Description</p>
                <p className="mt-1 whitespace-pre-wrap leading-6 text-gray-300">
                  {selectedApplication.storeDescription}
                </p>
              </div>

              <div>
                <p className="text-[#71717A]">Submitted Date</p>
                <p className="mt-1">
                  {new Date(selectedApplication.createdAt).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-[#71717A]">Application Status</p>
                <span
                  className={`mt-2 inline-block rounded-full border px-3 py-1 text-xs font-medium capitalize ${statusStyle[selectedApplication.status]}`}
                >
                  {selectedApplication.status}
                </span>
              </div>

              {selectedApplication.rejectionReason && (
                <div>
                  <p className="text-[#71717A]">Rejection Reason</p>
                  <p className="mt-1 text-red-400">
                    {selectedApplication.rejectionReason}
                  </p>
                </div>
              )}
            </div>

            {selectedApplication.status === "pending" && (
              <div className="mt-7 space-y-4">
                {showRejectForm && (
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Rejection Reason
                    </label>
                    <textarea
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      rows={3}
                      placeholder="Explain why this application is rejected..."
                      className="w-full resize-none rounded-lg border border-white/10 bg-[#0B0B12] p-3 text-sm outline-none focus:border-[#8B5CF6]"
                    />
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  {!showRejectForm ? (
                    <>
                      <button
                        onClick={handleApprove}
                        disabled={actionLoading}
                        className="flex-1 rounded-lg bg-green-600 px-4 py-3 text-sm font-medium hover:bg-green-700 disabled:opacity-50"
                      >
                        {actionLoading ? "Processing..." : "Approve"}
                      </button>

                      <button
                        onClick={() => setShowRejectForm(true)}
                        className="flex-1 rounded-lg bg-red-600 px-4 py-3 text-sm font-medium hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={handleReject}
                        disabled={actionLoading || !rejectionReason.trim()}
                        className="flex-1 rounded-lg bg-red-600 px-4 py-3 text-sm font-medium hover:bg-red-700 disabled:opacity-50"
                      >
                        {actionLoading ? "Processing..." : "Confirm Rejection"}
                      </button>

                      <button
                        onClick={() => {
                          setShowRejectForm(false);
                          setRejectionReason("");
                        }}
                        disabled={actionLoading}
                        className="rounded-lg border border-white/10 px-4 py-3 text-sm text-gray-300 hover:bg-white/5"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
