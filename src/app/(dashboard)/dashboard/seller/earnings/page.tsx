
"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import {
  getSellerEarnings,
  type SellerEarnings,
} from "@/services/order.service";

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export default function SellerEarningsPage() {
  const { data: session } = useSession();
  const sellerId = session?.user?.id;

  const [earnings, setEarnings] = useState<SellerEarnings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sellerId) {
      setLoading(false);
      return;
    }

    const fetchEarnings = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getSellerEarnings(sellerId);
        setEarnings(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load earnings"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEarnings();
  }, [sellerId]);

  const summary = earnings?.summary;

  return (
    <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div>
        <p className="mb-2 text-sm font-semibold tracking-wider text-[#A78BFA]">
          SELLER PANEL
        </p>

        <h1 className="text-2xl font-bold sm:text-3xl">
          Earnings
        </h1>

        <p className="mt-2 text-sm text-[#A1A1AA]">
          View your sales revenue, platform commission, and estimated earnings.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-10 text-center text-[#A1A1AA]">
          Loading earnings...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-10 text-center text-red-400">
          {error}
        </div>
      ) : (
        <>
          {/* Earnings Summary */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
              <p className="text-sm text-[#A1A1AA]">
                Total Gross Sales
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white">
                {formatPrice(summary?.totalGrossSales ?? 0)}
              </h2>

              <p className="mt-2 text-xs text-[#71717A]">
                Revenue from successful sales
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
              <p className="text-sm text-[#A1A1AA]">
                Platform Commission (10%)
              </p>

              <h2 className="mt-3 text-2xl font-bold text-yellow-400">
                {formatPrice(summary?.totalCommission ?? 0)}
              </h2>

              <p className="mt-2 text-xs text-[#71717A]">
                Commission deducted from sales
              </p>
            </div>

            <div className="rounded-xl border border-[#8B5CF6]/30 bg-[#151522] p-5">
              <p className="text-sm text-[#A1A1AA]">
                Estimated Net Earnings (90%)
              </p>

              <h2 className="mt-3 text-2xl font-bold text-green-400">
                {formatPrice(summary?.totalNetEarnings ?? 0)}
              </h2>

              <p className="mt-2 text-xs text-[#71717A]">
                Your earnings after commission
              </p>
            </div>
          </div>

          {/* Sales Count */}
          <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
            <p className="text-sm text-[#A1A1AA]">
              Total Successful Sales
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#C4B5FD]">
              {summary?.totalSales ?? 0}
            </h2>
          </div>

          {/* Earnings History */}
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
            <div className="border-b border-white/[0.08] p-5">
              <h2 className="text-lg font-semibold">
                Earnings History
              </h2>

              <p className="mt-1 text-sm text-[#71717A]">
                Your earnings from verified paid orders
              </p>
            </div>

            {!earnings?.history?.length ? (
              <div className="p-10 text-center text-[#A1A1AA]">
                No earnings history found yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left text-sm">
                  <thead className="bg-[#0B0B12] text-[#A1A1AA]">
                    <tr>
                      <th className="px-5 py-4 font-medium">Order ID</th>
                      <th className="px-5 py-4 font-medium">Product</th>
                      <th className="px-5 py-4 font-medium">Date</th>
                      <th className="px-5 py-4 font-medium">Gross Sale</th>
                      <th className="px-5 py-4 font-medium">Commission</th>
                      <th className="px-5 py-4 font-medium">Net Earnings</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/[0.06]">
                    {earnings.history.map((sale, index) => (
                      <tr
                        key={`${sale._id}-${sale.product.productId}-${index}`}
                        className="transition hover:bg-white/[0.02]"
                      >
                        <td className="px-5 py-4 font-medium text-[#C4B5FD]">
                          #{sale._id.slice(-8)}
                        </td>

                        <td className="px-5 py-4">
                          {sale.product.productName}
                        </td>

                        <td className="px-5 py-4 text-[#A1A1AA]">
                          {formatDate(sale.createdAt)}
                        </td>

                        <td className="px-5 py-4">
                          {formatPrice(sale.grossSale)}
                        </td>

                        <td className="px-5 py-4 text-yellow-400">
                          {formatPrice(sale.commission)}
                        </td>

                        <td className="px-5 py-4 font-semibold text-green-400">
                          {formatPrice(sale.netEarnings)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Commission Information */}
          <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
            <h3 className="font-semibold">How Earnings Are Calculated</h3>

            <div className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
              <p>Gross Sale = 100% of the successful product sale.</p>
              <p>Platform Commission = 10% of Gross Sale.</p>
              <p>Net Earnings = 90% of Gross Sale.</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
