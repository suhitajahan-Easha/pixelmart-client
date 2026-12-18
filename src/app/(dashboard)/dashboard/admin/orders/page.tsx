
"use client";

import { useEffect, useState } from "react";
import {
  getAllOrders,
  type AdminOrder,
} from "@/services/order.service";

const formatDate = (date: string) => {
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
    completed: "bg-green-500/10 text-green-400",
    cancelled: "bg-red-500/10 text-red-400",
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

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedOrder, setSelectedOrder] =
    useState<AdminOrder | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllOrders(appliedSearch, status);
        setOrders(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [appliedSearch, status]);

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "pending"
  ).length;
  const completedOrders = orders.filter(
    (order) => order.orderStatus === "completed"
  ).length;
  const cancelledOrders = orders.filter(
    (order) => order.orderStatus === "cancelled"
  ).length;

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
          Order Management
        </h1>

        <p className="mt-2 text-sm text-[#A1A1AA]">
          Monitor all marketplace orders and their payment information.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Orders",
            value: totalOrders,
            color: "text-white",
          },
          {
            label: "Pending Orders",
            value: pendingOrders,
            color: "text-yellow-400",
          },
          {
            label: "Completed Orders",
            value: completedOrders,
            color: "text-green-400",
          },
          {
            label: "Cancelled Orders",
            value: cancelledOrders,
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
            placeholder="Search by Order ID or Buyer Email..."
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
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </form>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
        <div className="border-b border-white/[0.08] p-5">
          <h2 className="text-lg font-semibold">All Orders</h2>
          <p className="mt-1 text-sm text-[#71717A]">
            {orders.length} orders found
          </p>
        </div>

        {loading ? (
          <div className="p-10 text-center text-[#A1A1AA]">
            Loading orders...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-red-400">
            {error}
          </div>
        ) : orders.length === 0 ? (
          <div className="p-10 text-center text-[#A1A1AA]">
            No orders found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-[#0B0B12] text-[#A1A1AA]">
                <tr>
                  <th className="px-5 py-4 font-medium">Order ID</th>
                  <th className="px-5 py-4 font-medium">Buyer</th>
                  <th className="px-5 py-4 font-medium">Products</th>
                  <th className="px-5 py-4 font-medium">Amount</th>
                  <th className="px-5 py-4 font-medium">Payment</th>
                  <th className="px-5 py-4 font-medium">Order Status</th>
                  <th className="px-5 py-4 font-medium">Order Date</th>
                  <th className="px-5 py-4 font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/[0.06]">
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4 font-medium text-[#C4B5FD]">
                      #{order._id.slice(-8)}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium">
                        {order.buyer?.name || "Unknown"}
                      </p>
                      <p className="mt-1 text-xs text-[#71717A]">
                        {order.buyer?.email || "No email"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p>{order.items.length} product(s)</p>
                      <p className="mt-1 max-w-[180px] truncate text-xs text-[#71717A]">
                        {order.items
                          .map((item) => item.productName)
                          .join(", ")}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-semibold">
                      {formatPrice(order.totalAmount)}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={order.paymentStatus} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={order.orderStatus} />
                    </td>

                    <td className="px-5 py-4 text-[#A1A1AA]">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => setSelectedOrder(order)}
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

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/10 bg-[#151522] p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-[#A1A1AA]">Order Details</p>
                <h2 className="mt-1 text-xl font-bold">
                  #{selectedOrder._id}
                </h2>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg px-3 py-1 text-xl text-[#A1A1AA] hover:bg-white/10 hover:text-white"
                aria-label="Close order details"
              >
                &times;
              </button>
            </div>

            {/* Buyer Information */}
            <div className="mt-6 rounded-lg border border-white/[0.08] bg-[#0B0B12] p-4">
              <h3 className="mb-3 font-semibold">Buyer Information</h3>
              <p className="text-sm text-white">
                {selectedOrder.buyer?.name || "Unknown"}
              </p>
              <p className="mt-1 break-all text-sm text-[#A1A1AA]">
                {selectedOrder.buyer?.email || "No email"}
              </p>
            </div>

            {/* Products */}
            <div className="mt-5">
              <h3 className="mb-3 font-semibold">Purchased Products</h3>

              <div className="space-y-3">
                {selectedOrder.items.map((item, index) => (
                  <div
                    key={`${item.productId}-${index}`}
                    className="flex items-center justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#0B0B12] p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={item.thumbnail}
                        alt={item.productName}
                        className="h-12 w-12 shrink-0 rounded-lg object-cover"
                      />

                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {item.productName}
                        </p>
                        <p className="mt-1 text-xs text-[#A1A1AA]">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>

                    <p className="shrink-0 text-sm font-semibold">
                      {formatPrice(item.finalPrice)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment and Order Status */}
            <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#0B0B12] p-4">
              <h3 className="mb-4 font-semibold">Order Information</h3>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Total Amount</span>
                  <span className="font-bold">
                    {formatPrice(selectedOrder.totalAmount)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Payment Status</span>
                  <StatusBadge status={selectedOrder.paymentStatus} />
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Order Status</span>
                  <StatusBadge status={selectedOrder.orderStatus} />
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Order Date</span>
                  <span className="text-right">
                    {formatDate(selectedOrder.createdAt)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#A1A1AA]">Last Updated</span>
                  <span className="text-right">
                    {formatDate(selectedOrder.updatedAt)}
                  </span>
                </div>

                {selectedOrder.payment?.validationDate && (
                  <div className="flex justify-between gap-3">
                    <span className="text-[#A1A1AA]">
                      Payment Validated
                    </span>
                    <span className="text-right">
                      {formatDate(
                        selectedOrder.payment.validationDate
                      )}
                    </span>
                  </div>
                )}

                {selectedOrder.payment?.transactionId && (
                  <div className="flex justify-between gap-3">
                    <span className="text-[#A1A1AA]">
                      Transaction ID
                    </span>
                    <span className="max-w-[60%] break-all text-right text-xs">
                      {selectedOrder.payment.transactionId}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <p className="mt-5 text-xs text-[#71717A]">
              Payment status is displayed from the payment verification
              process. Admins cannot manually mark orders as paid.
            </p>

            <button
              onClick={() => setSelectedOrder(null)}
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
