
"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import {
  getSellerSales,
  type SellerSale,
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

export default function SellerSalesPage() {
  const { data: session } = useSession();
  const sellerId = session?.user?.id;

  const [sales, setSales] = useState<SellerSale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sellerId) {
      setLoading(false);
      return;
    }

    const fetchSales = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getSellerSales(sellerId);
        setSales(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load sales"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSales();
  }, [sellerId]);

  const totalGross = sales.reduce(
    (total, sale) => total + sale.grossSale,
    0
  );

  const totalCommission = sales.reduce(
    (total, sale) => total + sale.commission,
    0
  );

  const totalEarnings = sales.reduce(
    (total, sale) => total + sale.netEarnings,
    0
  );

  return (
    <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div>
        <p className="mb-2 text-sm font-semibold tracking-wider text-[#A78BFA]">
          SELLER PANEL
        </p>

        <h1 className="text-2xl font-bold sm:text-3xl">
          Sales
        </h1>

        <p className="mt-2 text-sm text-[#A1A1AA]">
          Track your product sales and earnings from successful orders.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Gross Sales",
            value: totalGross,
            color: "text-white",
          },
          {
            label: "Platform Commission",
            value: totalCommission,
            color: "text-yellow-400",
          },
          {
            label: "Net Earnings",
            value: totalEarnings,
            color: "text-green-400",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/[0.08] bg-[#151522] p-5"
          >
            <p className="text-sm text-[#A1A1AA]">{item.label}</p>
            <h2 className={`mt-3 text-2xl font-bold ${item.color}`}>
              {formatPrice(item.value)}
            </h2>
          </div>
        ))}
      </div>

      {/* Sales Table */}
      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
        <div className="border-b border-white/[0.08] p-5">
          <h2 className="text-lg font-semibold">Sales History</h2>
          <p className="mt-1 text-sm text-[#71717A]">
            {sales.length} successful product sales
          </p>
        </div>

        {loading ? (
          <div className="p-10 text-center text-[#A1A1AA]">
            Loading sales...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-red-400">
            {error}
          </div>
        ) : sales.length === 0 ? (
          <div className="p-10 text-center text-[#A1A1AA]">
            No sales found yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-[#0B0B12] text-[#A1A1AA]">
                <tr>
                  <th className="px-5 py-4 font-medium">Order ID</th>
                  <th className="px-5 py-4 font-medium">Product</th>
                  <th className="px-5 py-4 font-medium">Purchase Date</th>
                  <th className="px-5 py-4 font-medium">Quantity</th>
                  <th className="px-5 py-4 font-medium">Gross Sale</th>
                  <th className="px-5 py-4 font-medium">Commission</th>
                  <th className="px-5 py-4 font-medium">Net Earnings</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/[0.06]">
                {sales.map((sale, index) => (
                  <tr
                    key={`${sale._id}-${sale.product.productId}-${index}`}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4 font-medium text-[#C4B5FD]">
                      #{sale._id.slice(-8)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={sale.product.thumbnail}
                          alt={sale.product.productName}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                        <span className="max-w-[180px] truncate font-medium">
                          {sale.product.productName}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-[#A1A1AA]">
                      {formatDate(sale.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      {sale.product.quantity}
                    </td>

                    <td className="px-5 py-4 font-medium">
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
    </div>
  );
}
