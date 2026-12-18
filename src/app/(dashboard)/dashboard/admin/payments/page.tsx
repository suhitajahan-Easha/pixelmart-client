
"use client";

import { useEffect, useState } from "react";
import {
  getAllPayments,
  type AdminPayment,
} from "@/services/payment.service";

const formatDate = (date?: string) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const formatPrice = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-400",
    paid: "bg-green-500/10 text-green-400",
    failed: "bg-red-500/10 text-red-400",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
        styles[status] || "bg-gray-500/10 text-gray-400"
      }`}
    >
      {status}
    </span>
  );
};

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<AdminPayment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedPayment, setSelectedPayment] =
    useState<AdminPayment | null>(null);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllPayments(appliedSearch, status);
        setPayments(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load payments"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [appliedSearch, status]);

  const totalPayments = payments.length;
  const paidPayments = payments.filter(
    (payment) => payment.paymentStatus === "paid"
  ).length;
  const pendingPayments = payments.filter(
    (payment) => payment.paymentStatus === "pending"
  ).length;
  const failedPayments = payments.filter(
    (payment) => payment.paymentStatus === "failed"
  ).length;

  const totalRevenue = payments
    .filter((payment) => payment.paymentStatus === "paid")
    .reduce((total, payment) => total + payment.amount, 0);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAppliedSearch(search.trim());
  };

  return (
    <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div>
        <p className="mb-2 text-sm font-semibold tracking-wider text-[#A78BFA]">
          ADMIN PANEL
        </p>

        <h1 className="text-2xl font-bold sm:text-3xl">
          Payment Management
        </h1>

        <p className="mt-2 text-sm text-[#A1A1AA]">
          Monitor marketplace transactions and payment verification.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Payments",
            value: totalPayments,
            color: "text-white",
          },
          {
            label: "Successful Payments",
            value: paidPayments,
            color: "text-green-400",
          },
          {
            label: "Pending Payments",
            value: pendingPayments,
            color: "text-yellow-400",
          },
          {
            label: "Failed Payments",
            value: failedPayments,
            color: "text-red-400",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/[0.08] bg-[#151522] p-5"
          >
            <p className="text-sm text-[#A1A1AA]">{item.label}</p>
            <h2 className={`mt-3 text-3xl font-bold ${item.color}`}>
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Revenue */}
      <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
        <p className="text-sm text-[#A1A1AA]">
          Verified Payment Revenue
        </p>
        <h2 className="mt-2 text-3xl font-bold text-[#C4B5FD]">
          {formatPrice(totalRevenue)}
        </h2>
        <p className="mt-2 text-xs text-[#71717A]">
          Based on successful payments in the current result set.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-4 sm:p-5">
        <form
          onSubmit={handleSearch}
          className="flex flex-col gap-3 md:flex-row"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Transaction ID..."
            className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none placeholder:text-[#71717A] focus:border-[#8B5CF6]"
          />

          <button
            type="submit"
            className="rounded-lg bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
          >
            Search
          </button>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none focus:border-[#8B5CF6]"
          >
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </form>
      </div>

      {/* Payments Table */}
      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
        <div className="border-b border-white/[0.08] p-5">
          <h2 className="text-lg font-semibold">All Payments</h2>
          <p className="mt-1 text-sm text-[#71717A]">
            {payments.length} payments found
          </p>
        </div>

        {loading ? (
          <div className="p-10 text-center text-[#A1A1AA]">
            Loading payments...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-red-400">
            {error}
          </div>
        ) : payments.length === 0 ? (
          <div className="p-10 text-center text-[#A1A1AA]">
            No payments found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-[#0B0B12] text-[#A1A1AA]">
                <tr>
                  <th className="px-5 py-4 font-medium">Transaction ID</th>
                  <th className="px-5 py-4 font-medium">Order ID</th>
                  <th className="px-5 py-4 font-medium">Buyer</th>
                  <th className="px-5 py-4 font-medium">Gateway</th>
                  <th className="px-5 py-4 font-medium">Amount</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium">Validation Date</th>
                  <th className="px-5 py-4 font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/[0.06]">
                {payments.map((payment) => (
                  <tr
                    key={payment._id}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4 font-medium text-[#C4B5FD]">
                      {payment.transactionId
                        ? `${payment.transactionId.slice(0, 12)}...`
                        : "Not available"}
                    </td>

                    <td className="px-5 py-4 text-[#A1A1AA]">
                      #{payment.orderId.slice(-8)}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium">
                        {payment.buyer?.name || "Unknown"}
                      </p>
                      <p className="mt-1 text-xs text-[#71717A]">
                        {payment.buyer?.email || "No email"}
                      </p>
                    </td>

                    <td className="px-5 py-4 capitalize">
                      {payment.paymentGateway}
                    </td>

                    <td className="px-5 py-4 font-semibold">
                      {formatPrice(payment.amount)}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={payment.paymentStatus} />
                    </td>

                    <td className="px-5 py-4 text-[#A1A1AA]">
                      {formatDate(payment.validationDate)}
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => setSelectedPayment(payment)}
                        className="whitespace-nowrap rounded-lg border border-[#8B5CF6]/40 px-3 py-2 text-xs font-medium text-[#C4B5FD] transition hover:bg-[#8B5CF6]/10"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedPayment(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-white/10 bg-[#151522] p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-[#A1A1AA]">
                  Payment Details
                </p>
                <h2 className="mt-1 text-xl font-bold">
                  Transaction Information
                </h2>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-lg px-3 py-1 text-xl text-[#A1A1AA] hover:bg-white/10 hover:text-white"
                aria-label="Close payment details"
              >
                &times;
              </button>
            </div>

            {/* Buyer Information */}
            <div className="mt-6 rounded-lg border border-white/[0.08] bg-[#0B0B12] p-4">
              <h3 className="mb-3 font-semibold">Buyer Information</h3>
              <p className="text-sm">
                {selectedPayment.buyer?.name || "Unknown"}
              </p>
              <p className="mt-1 break-all text-sm text-[#A1A1AA]">
                {selectedPayment.buyer?.email || "No email"}
              </p>
            </div>

            {/* Payment Information */}
            <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#0B0B12] p-4">
              <h3 className="mb-4 font-semibold">
                Transaction Details
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Transaction ID</span>
                  <span className="max-w-[60%] break-all text-right">
                    {selectedPayment.transactionId || "Not available"}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Order ID</span>
                  <span className="max-w-[60%] break-all text-right">
                    {selectedPayment.orderId}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Payment Gateway</span>
                  <span className="capitalize">
                    {selectedPayment.paymentGateway}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Amount</span>
                  <span className="font-bold">
                    {formatPrice(selectedPayment.amount)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Payment Status</span>
                  <StatusBadge status={selectedPayment.paymentStatus} />
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Created Date</span>
                  <span className="text-right">
                    {formatDate(selectedPayment.createdAt)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Validation Date</span>
                  <span className="text-right">
                    {formatDate(selectedPayment.validationDate)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#0B0B12] p-4">
              <h3 className="font-semibold">Gateway Validation</h3>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                {selectedPayment.paymentStatus === "paid"
                  ? "This payment was verified successfully through the payment gateway."
                  : selectedPayment.paymentStatus === "pending"
                    ? "This payment is awaiting successful verification."
                    : "The payment gateway did not confirm this payment as successful."}
              </p>
              <p className="mt-2 text-xs text-[#71717A]">
                Gateway: {selectedPayment.paymentGateway}
              </p>
            </div>

            <p className="mt-5 text-xs text-[#71717A]">
              Payment records are monitored by Admin. Payment status is
              controlled by the payment verification process.
            </p>

            <button
              onClick={() => setSelectedPayment(null)}
              className="mt-5 w-full rounded-lg bg-[#8B5CF6] py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
