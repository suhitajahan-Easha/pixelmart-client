


// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "@/lib/auth-client";
// import { getBuyerOrders, BuyerOrder } from "@/services/order.service";

// export default function MyPurchasesPage() {
//   const { data: session, isPending } = useSession();
//   const [orders, setOrders] = useState<BuyerOrder[]>([]);
//   const [selectedOrder, setSelectedOrder] = useState<BuyerOrder | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchOrders = async () => {
//       if (!session?.user?.id) {
//         setLoading(false);
//         return;
//       }

//       try {
//         setLoading(true);
//         setError("");
//         const data = await getBuyerOrders(session.user.id);
//         setOrders(data);
//       } catch (error) {
//         setError(error instanceof Error ? error.message : "Failed to load purchases");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (!isPending) fetchOrders();
//   }, [session?.user?.id, isPending]);

//   const totalSpent = orders
//     .filter((order) => order.paymentStatus === "paid")
//     .reduce((total, order) => total + order.totalAmount, 0);

//   const getPaymentStyle = (status: BuyerOrder["paymentStatus"]) => {
//     if (status === "paid") return "bg-emerald-500/10 text-emerald-400";
//     if (status === "failed") return "bg-red-500/10 text-red-400";
//     return "bg-amber-500/10 text-amber-400";
//   };

//   const getOrderStyle = (status: BuyerOrder["orderStatus"]) => {
//     if (status === "completed") return "bg-emerald-500/10 text-emerald-400";
//     if (status === "cancelled") return "bg-red-500/10 text-red-400";
//     return "bg-amber-500/10 text-amber-400";
//   };

//   if (isPending || loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#0B0B12] text-[#A1A1AA]">
//         Loading purchases...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-[#0B0B12] p-4 sm:p-6">
//         <div className="rounded-xl border border-red-500/20 bg-[#151522] p-6 text-red-400">
//           {error}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6">
//       <div>
//         <h1 className="text-2xl font-bold text-white">My Purchases</h1>
//         <p className="mt-1 text-sm text-[#A1A1AA]">
//           Track your orders, payments, and purchased digital products.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
//           <p className="text-sm text-[#A1A1AA]">Total Orders</p>
//           <h2 className="mt-2 text-2xl font-bold text-white">
//             {orders.length}
//           </h2>
//         </div>

//         <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
//           <p className="text-sm text-[#A1A1AA]">Total Spent</p>
//           <h2 className="mt-2 text-2xl font-bold text-[#C4B5FD]">
//             ${totalSpent.toFixed(2)}
//           </h2>
//         </div>
//       </div>

//       <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
//         <div className="border-b border-white/[0.08] p-5">
//           <h2 className="font-semibold text-white">Order History</h2>
//           <p className="mt-1 text-sm text-[#71717A]">
//             View your purchase history and order details.
//           </p>
//         </div>

//         {orders.length === 0 ? (
//           <div className="p-10 text-center">
//             <p className="text-[#A1A1AA]">
//               You haven't made any purchases yet.
//             </p>
//           </div>
//         ) : (
//           <>
//             <div className="hidden overflow-x-auto lg:block">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white/[0.03] text-[#A1A1AA]">
//                   <tr>
//                     <th className="p-4">Order ID</th>
//                     <th className="p-4">Purchase Date</th>
//                     <th className="p-4">Purchased Products</th>
//                     <th className="p-4">Total Amount</th>
//                     <th className="p-4">Payment Status</th>
//                     <th className="p-4">Order Status</th>
//                     <th className="p-4">Action</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {orders.map((order) => (
//                     <tr
//                       key={order._id}
//                       className="border-t border-white/[0.06] text-white transition hover:bg-white/[0.02]"
//                     >
//                       <td className="p-4 font-mono text-xs text-[#A1A1AA]">
//                         #{order._id.slice(-8)}
//                       </td>
//                       <td className="whitespace-nowrap p-4 text-[#A1A1AA]">
//                         {new Date(order.createdAt).toLocaleDateString()}
//                       </td>
//                       <td className="p-4">
//                         <div className="max-w-[220px] space-y-1">
//                           {order.items.map((item) => (
//                             <p key={item.productId} className="truncate">
//                               {item.productName} × {item.quantity}
//                             </p>
//                           ))}
//                         </div>
//                       </td>
//                       <td className="whitespace-nowrap p-4 font-semibold">
//                         ${order.totalAmount.toFixed(2)}
//                       </td>
//                       <td className="p-4">
//                         <span
//                           className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getPaymentStyle(order.paymentStatus)}`}
//                         >
//                           {order.paymentStatus}
//                         </span>
//                       </td>
//                       <td className="p-4">
//                         <span
//                           className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getOrderStyle(order.orderStatus)}`}
//                         >
//                           {order.orderStatus}
//                         </span>
//                       </td>
//                       <td className="p-4">
//                         <button
//                           onClick={() => setSelectedOrder(order)}
//                           className="whitespace-nowrap font-medium text-[#C4B5FD] transition hover:text-[#8B5CF6]"
//                         >
//                           View Details
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             <div className="space-y-4 p-4 lg:hidden">
//               {orders.map((order) => (
//                 <div
//                   key={order._id}
//                   className="space-y-4 rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div>
//                       <p className="font-mono text-xs text-[#A1A1AA]">
//                         Order #{order._id.slice(-8)}
//                       </p>
//                       <p className="mt-1 text-xs text-[#71717A]">
//                         {new Date(order.createdAt).toLocaleDateString()}
//                       </p>
//                     </div>
//                     <p className="font-semibold text-white">
//                       ${order.totalAmount.toFixed(2)}
//                     </p>
//                   </div>

//                   <div className="space-y-2 text-sm text-white">
//                     {order.items.map((item) => (
//                       <p key={item.productId}>
//                         {item.productName} × {item.quantity}
//                       </p>
//                     ))}
//                   </div>

//                   <div className="flex flex-wrap gap-2">
//                     <span
//                       className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getPaymentStyle(order.paymentStatus)}`}
//                     >
//                       Payment: {order.paymentStatus}
//                     </span>
//                     <span
//                       className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getOrderStyle(order.orderStatus)}`}
//                     >
//                       Order: {order.orderStatus}
//                     </span>
//                   </div>

//                   <button
//                     onClick={() => setSelectedOrder(order)}
//                     className="text-sm font-medium text-[#C4B5FD] hover:text-[#8B5CF6]"
//                   >
//                     View Details →
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>

//       {selectedOrder && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
//           onClick={() => setSelectedOrder(null)}
//         >
//           <div
//             className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <div className="flex items-center justify-between">
//               <div>
//                 <h2 className="text-lg font-semibold text-white">
//                   Order Details
//                 </h2>
//                 <p className="mt-1 text-sm text-[#A1A1AA]">
//                   Purchase and payment summary
//                 </p>
//               </div>
//               <button
//                 onClick={() => setSelectedOrder(null)}
//                 className="rounded-lg px-3 py-1 text-2xl text-[#A1A1AA] hover:bg-white/[0.05] hover:text-white"
//               >
//                 ×
//               </button>
//             </div>

//             <div className="mt-6 space-y-5 text-sm">
//               <div>
//                 <p className="text-[#A1A1AA]">Order ID</p>
//                 <p className="mt-1 break-all font-mono text-xs text-white">
//                   {selectedOrder._id}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-[#A1A1AA]">Purchase Date</p>
//                 <p className="mt-1 text-white">
//                   {new Date(selectedOrder.createdAt).toLocaleString()}
//                 </p>
//               </div>

//               <div>
//                 <p className="mb-3 text-[#A1A1AA]">Purchased Products</p>
//                 {selectedOrder.items.map((item) => (
//                   <div
//                     key={item.productId}
//                     className="flex justify-between gap-3 border-b border-white/[0.06] py-3"
//                   >
//                     <div>
//                       <p className="text-white">{item.productName}</p>
//                       <p className="mt-1 text-xs text-[#71717A]">
//                         Quantity: {item.quantity}
//                       </p>
//                     </div>
//                     <p className="whitespace-nowrap text-white">
//                       ${item.finalPrice.toFixed(2)}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               <div className="space-y-3 border-t border-white/[0.08] pt-4">
//                 <div className="flex justify-between text-[#A1A1AA]">
//                   <span>Subtotal</span>
//                   <span>${selectedOrder.subtotal.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between text-[#A1A1AA]">
//                   <span>Discount</span>
//                   <span>-${selectedOrder.discount.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between border-t border-white/[0.08] pt-3 font-semibold text-[#C4B5FD]">
//                   <span>Total Amount</span>
//                   <span>${selectedOrder.totalAmount.toFixed(2)}</span>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div className="rounded-lg bg-[#0B0B12] p-3">
//                   <p className="text-xs text-[#A1A1AA]">Payment Status</p>
//                   <p className="mt-2 font-medium capitalize text-white">
//                     {selectedOrder.paymentStatus}
//                   </p>
//                 </div>
//                 <div className="rounded-lg bg-[#0B0B12] p-3">
//                   <p className="text-xs text-[#A1A1AA]">Order Status</p>
//                   <p className="mt-2 font-medium capitalize text-white">
//                     {selectedOrder.orderStatus}
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-5 rounded-xl border border-white/10 bg-[#0B0B12] p-4">
//                 <h3 className="mb-3 font-semibold text-white">
//                   Transaction Information
//                 </h3>

//                 <div className="space-y-2 text-sm">
//                   <p className="text-[#A1A1AA]">
//                     Transaction ID:{" "}
//                     <span className="break-all text-white">
//                       {selectedOrder.payment?.transactionId ||
//                         "Not available yet"}
//                     </span>
//                   </p>

//                   <p className="text-[#A1A1AA]">
//                     Payment Gateway:{" "}
//                     <span className="text-white">
//                       {selectedOrder.payment?.paymentGateway || "N/A"}
//                     </span>
//                   </p>

//                   <p className="text-[#A1A1AA]">
//                     Payment Status:{" "}
//                     <span className="text-white">
//                       {selectedOrder.payment?.paymentStatus ||
//                         selectedOrder.paymentStatus}
//                     </span>
//                   </p>

//                   <p className="text-[#A1A1AA]">
//                     Validation Date:{" "}
//                     <span className="text-white">
//                       {selectedOrder.payment?.validationDate
//                         ? new Date(
//                             selectedOrder.payment.validationDate,
//                           ).toLocaleString()
//                         : "Not validated yet"}
//                     </span>
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <button
//               onClick={() => setSelectedOrder(null)}
//               className="mt-6 w-full rounded-lg bg-[#8B5CF6] py-3 font-medium text-white transition hover:bg-[#7C3AED]"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "@/lib/auth-client";
// import { getBuyerOrders, BuyerOrder } from "@/services/order.service";
// import {
//   getBuyerReviews,
//   createReview,
//   updateReview,
//   BuyerReview,
// } from "@/services/review.service";

// export default function MyPurchasesPage() {
//   const { data: session, isPending } = useSession();

//   const [orders, setOrders] = useState<BuyerOrder[]>([]);
//   const [reviews, setReviews] = useState<BuyerReview[]>([]);
//   const [selectedOrder, setSelectedOrder] = useState<BuyerOrder | null>(null);
//   const [selectedProduct, setSelectedProduct] = useState<{
//     productId: string;
//     productName: string;
//   } | null>(null);

//   const [rating, setRating] = useState(5);
//   const [comment, setComment] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [savingReview, setSavingReview] = useState(false);
//   const [error, setError] = useState("");
//   const [reviewError, setReviewError] = useState("");
//   const [success, setSuccess] = useState("");

//   const buyerId = session?.user?.id;

//   const fetchPurchases = async () => {
//     if (!buyerId) {
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       setError("");

//       const [orderData, reviewData] = await Promise.all([
//         getBuyerOrders(buyerId),
//         getBuyerReviews(buyerId),
//       ]);

//       setOrders(orderData);
//       setReviews(reviewData);
//     } catch (error) {
//       setError(
//         error instanceof Error ? error.message : "Failed to load purchases"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (!isPending) fetchPurchases();
//   }, [buyerId, isPending]);

//   const totalSpent = orders
//     .filter((order) => order.paymentStatus === "paid")
//     .reduce((total, order) => total + order.totalAmount, 0);

//   const getPaymentStyle = (status: BuyerOrder["paymentStatus"]) => {
//     if (status === "paid") return "bg-emerald-500/10 text-emerald-400";
//     if (status === "failed") return "bg-red-500/10 text-red-400";
//     return "bg-amber-500/10 text-amber-400";
//   };

//   const getOrderStyle = (status: BuyerOrder["orderStatus"]) => {
//     if (status === "completed") return "bg-emerald-500/10 text-emerald-400";
//     if (status === "cancelled") return "bg-red-500/10 text-red-400";
//     return "bg-amber-500/10 text-amber-400";
//   };

//   const getProductReview = (productId: string) => {
//     return reviews.find((review) => review.productId === productId);
//   };

//   const openReviewModal = (
//     productId: string,
//     productName: string
//   ) => {
//     const existingReview = getProductReview(productId);

//     setSelectedProduct({ productId, productName });
//     setRating(existingReview?.rating || 5);
//     setComment(existingReview?.comment || "");
//     setReviewError("");
//     setSuccess("");
//   };

//   const handleSubmitReview = async () => {
//     if (!buyerId || !selectedProduct) return;

//     if (!comment.trim()) {
//       setReviewError("Please write a review comment.");
//       return;
//     }

//     try {
//       setSavingReview(true);
//       setReviewError("");
//       setSuccess("");

//       const existingReview = getProductReview(selectedProduct.productId);

//       if (existingReview) {
//         await updateReview(existingReview._id, {
//           buyerId,
//           rating,
//           comment: comment.trim(),
//         });
//       } else {
//         await createReview({
//           buyerId,
//           productId: selectedProduct.productId,
//           rating,
//           comment: comment.trim(),
//         });
//       }

//       const updatedReviews = await getBuyerReviews(buyerId);
//       setReviews(updatedReviews);

//       setSuccess("Your review has been saved successfully.");

//       setTimeout(() => {
//         setSelectedProduct(null);
//         setSuccess("");
//       }, 1000);
//     } catch (error) {
//       setReviewError(
//         error instanceof Error ? error.message : "Failed to save review"
//       );
//     } finally {
//       setSavingReview(false);
//     }
//   };

//   if (isPending || loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#0B0B12] text-[#A1A1AA]">
//         Loading purchases...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-[#0B0B12] p-4 sm:p-6">
//         <div className="rounded-xl border border-red-500/20 bg-[#151522] p-6 text-red-400">
//           {error}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6">
//       <div>
//         <h1 className="text-2xl font-bold text-white">My Purchases</h1>
//         <p className="mt-1 text-sm text-[#A1A1AA]">
//           Track your orders, payments, and purchased digital products.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
//           <p className="text-sm text-[#A1A1AA]">Total Orders</p>
//           <h2 className="mt-2 text-2xl font-bold text-white">
//             {orders.length}
//           </h2>
//         </div>

//         <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
//           <p className="text-sm text-[#A1A1AA]">Total Spent</p>
//           <h2 className="mt-2 text-2xl font-bold text-[#C4B5FD]">
//             ${totalSpent.toFixed(2)}
//           </h2>
//         </div>
//       </div>

//       <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
//         <div className="border-b border-white/[0.08] p-5">
//           <h2 className="font-semibold text-white">Order History</h2>
//           <p className="mt-1 text-sm text-[#71717A]">
//             View your purchase history and order details.
//           </p>
//         </div>

//         {orders.length === 0 ? (
//           <div className="p-10 text-center">
//             <p className="text-[#A1A1AA]">
//               You haven't made any purchases yet.
//             </p>
//           </div>
//         ) : (
//           <>
//             <div className="hidden overflow-x-auto lg:block">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white/[0.03] text-[#A1A1AA]">
//                   <tr>
//                     <th className="p-4">Order ID</th>
//                     <th className="p-4">Purchase Date</th>
//                     <th className="p-4">Purchased Products</th>
//                     <th className="p-4">Total Amount</th>
//                     <th className="p-4">Payment Status</th>
//                     <th className="p-4">Order Status</th>
//                     <th className="p-4">Action</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {orders.map((order) => (
//                     <tr
//                       key={order._id}
//                       className="border-t border-white/[0.06] text-white transition hover:bg-white/[0.02]"
//                     >
//                       <td className="p-4 font-mono text-xs text-[#A1A1AA]">
//                         #{order._id.slice(-8)}
//                       </td>
//                       <td className="whitespace-nowrap p-4 text-[#A1A1AA]">
//                         {new Date(order.createdAt).toLocaleDateString()}
//                       </td>
//                       <td className="p-4">
//                         <div className="max-w-[260px] space-y-3">
//                           {order.items.map((item) => {
//                             const review = getProductReview(item.productId);

//                             return (
//                               <div key={item.productId}>
//                                 <p className="truncate">
//                                   {item.productName} × {item.quantity}
//                                 </p>

//                                 {order.paymentStatus === "paid" && (
//                                   <button
//                                     onClick={() =>
//                                       openReviewModal(
//                                         item.productId,
//                                         item.productName
//                                       )
//                                     }
//                                     className="mt-1 text-xs font-medium text-[#C4B5FD] hover:text-white"
//                                   >
//                                     {review ? "Edit Review" : "★ Review Product"}
//                                   </button>
//                                 )}
//                               </div>
//                             );
//                           })}
//                         </div>
//                       </td>
//                       <td className="whitespace-nowrap p-4 font-semibold">
//                         ${order.totalAmount.toFixed(2)}
//                       </td>
//                       <td className="p-4">
//                         <span
//                           className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getPaymentStyle(order.paymentStatus)}`}
//                         >
//                           {order.paymentStatus}
//                         </span>
//                       </td>
//                       <td className="p-4">
//                         <span
//                           className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getOrderStyle(order.orderStatus)}`}
//                         >
//                           {order.orderStatus}
//                         </span>
//                       </td>
//                       <td className="p-4">
//                         <button
//                           onClick={() => setSelectedOrder(order)}
//                           className="whitespace-nowrap font-medium text-[#C4B5FD] transition hover:text-[#8B5CF6]"
//                         >
//                           View Details
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             <div className="space-y-4 p-4 lg:hidden">
//               {orders.map((order) => (
//                 <div
//                   key={order._id}
//                   className="space-y-4 rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div>
//                       <p className="font-mono text-xs text-[#A1A1AA]">
//                         Order #{order._id.slice(-8)}
//                       </p>
//                       <p className="mt-1 text-xs text-[#71717A]">
//                         {new Date(order.createdAt).toLocaleDateString()}
//                       </p>
//                     </div>
//                     <p className="font-semibold text-white">
//                       ${order.totalAmount.toFixed(2)}
//                     </p>
//                   </div>

//                   <div className="space-y-3 text-sm text-white">
//                     {order.items.map((item) => {
//                       const review = getProductReview(item.productId);

//                       return (
//                         <div key={item.productId}>
//                           <p>{item.productName} × {item.quantity}</p>

//                           {order.paymentStatus === "paid" && (
//                             <button
//                               onClick={() =>
//                                 openReviewModal(
//                                   item.productId,
//                                   item.productName
//                                 )
//                               }
//                               className="mt-1 text-xs font-medium text-[#C4B5FD] hover:text-white"
//                             >
//                               {review ? "Edit Review" : "★ Review Product"}
//                             </button>
//                           )}
//                         </div>
//                       );
//                     })}
//                   </div>

//                   <div className="flex flex-wrap gap-2">
//                     <span
//                       className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getPaymentStyle(order.paymentStatus)}`}
//                     >
//                       Payment: {order.paymentStatus}
//                     </span>
//                     <span
//                       className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getOrderStyle(order.orderStatus)}`}
//                     >
//                       Order: {order.orderStatus}
//                     </span>
//                   </div>

//                   <button
//                     onClick={() => setSelectedOrder(order)}
//                     className="text-sm font-medium text-[#C4B5FD] hover:text-[#8B5CF6]"
//                   >
//                     View Details →
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>

//       {selectedOrder && (
//         <div
//           className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
//           onClick={() => setSelectedOrder(null)}
//         >
//           <div
//             className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <div className="flex items-center justify-between">
//               <div>
//                 <h2 className="text-lg font-semibold text-white">
//                   Order Details
//                 </h2>
//                 <p className="mt-1 text-sm text-[#A1A1AA]">
//                   Purchase and payment summary
//                 </p>
//               </div>
//               <button
//                 onClick={() => setSelectedOrder(null)}
//                 className="rounded-lg px-3 py-1 text-2xl text-[#A1A1AA] hover:bg-white/[0.05] hover:text-white"
//               >
//                 ×
//               </button>
//             </div>

//             <div className="mt-6 space-y-5 text-sm">
//               <div>
//                 <p className="text-[#A1A1AA]">Order ID</p>
//                 <p className="mt-1 break-all font-mono text-xs text-white">
//                   {selectedOrder._id}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-[#A1A1AA]">Purchase Date</p>
//                 <p className="mt-1 text-white">
//                   {new Date(selectedOrder.createdAt).toLocaleString()}
//                 </p>
//               </div>

//               <div>
//                 <p className="mb-3 text-[#A1A1AA]">Purchased Products</p>
//                 {selectedOrder.items.map((item) => (
//                   <div
//                     key={item.productId}
//                     className="flex justify-between gap-3 border-b border-white/[0.06] py-3"
//                   >
//                     <div>
//                       <p className="text-white">{item.productName}</p>
//                       <p className="mt-1 text-xs text-[#71717A]">
//                         Quantity: {item.quantity}
//                       </p>
//                     </div>
//                     <p className="whitespace-nowrap text-white">
//                       ${item.finalPrice.toFixed(2)}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               <div className="space-y-3 border-t border-white/[0.08] pt-4">
//                 <div className="flex justify-between text-[#A1A1AA]">
//                   <span>Subtotal</span>
//                   <span>${selectedOrder.subtotal.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between text-[#A1A1AA]">
//                   <span>Discount</span>
//                   <span>-${selectedOrder.discount.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between border-t border-white/[0.08] pt-3 font-semibold text-[#C4B5FD]">
//                   <span>Total Amount</span>
//                   <span>${selectedOrder.totalAmount.toFixed(2)}</span>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div className="rounded-lg bg-[#0B0B12] p-3">
//                   <p className="text-xs text-[#A1A1AA]">Payment Status</p>
//                   <p className="mt-2 font-medium capitalize text-white">
//                     {selectedOrder.paymentStatus}
//                   </p>
//                 </div>
//                 <div className="rounded-lg bg-[#0B0B12] p-3">
//                   <p className="text-xs text-[#A1A1AA]">Order Status</p>
//                   <p className="mt-2 font-medium capitalize text-white">
//                     {selectedOrder.orderStatus}
//                   </p>
//                 </div>
//               </div>

//               <div className="rounded-xl border border-white/10 bg-[#0B0B12] p-4">
//                 <h3 className="mb-3 font-semibold text-white">
//                   Transaction Information
//                 </h3>

//                 <div className="space-y-2 text-sm">
//                   <p className="text-[#A1A1AA]">
//                     Transaction ID:{" "}
//                     <span className="break-all text-white">
//                       {selectedOrder.payment?.transactionId || "Not available yet"}
//                     </span>
//                   </p>

//                   <p className="text-[#A1A1AA]">
//                     Payment Gateway:{" "}
//                     <span className="text-white">
//                       {selectedOrder.payment?.paymentGateway || "N/A"}
//                     </span>
//                   </p>

//                   <p className="text-[#A1A1AA]">
//                     Payment Status:{" "}
//                     <span className="text-white">
//                       {selectedOrder.payment?.paymentStatus || selectedOrder.paymentStatus}
//                     </span>
//                   </p>

//                   <p className="text-[#A1A1AA]">
//                     Validation Date:{" "}
//                     <span className="text-white">
//                       {selectedOrder.payment?.validationDate
//                         ? new Date(selectedOrder.payment.validationDate).toLocaleString()
//                         : "Not validated yet"}
//                     </span>
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <button
//               onClick={() => setSelectedOrder(null)}
//               className="mt-6 w-full rounded-lg bg-[#8B5CF6] py-3 font-medium text-white transition hover:bg-[#7C3AED]"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       {selectedProduct && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
//           onClick={() => !savingReview && setSelectedProduct(null)}
//         >
//           <div
//             className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#151522] p-6"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <div className="flex items-start justify-between gap-3">
//               <div>
//                 <h2 className="text-lg font-semibold text-white">
//                   {getProductReview(selectedProduct.productId)
//                     ? "Edit Your Review"
//                     : "Review Product"}
//                 </h2>
//                 <p className="mt-1 text-sm text-[#A1A1AA]">
//                   {selectedProduct.productName}
//                 </p>
//               </div>

//               <button
//                 disabled={savingReview}
//                 onClick={() => setSelectedProduct(null)}
//                 className="text-2xl text-[#A1A1AA] hover:text-white disabled:opacity-50"
//               >
//                 ×
//               </button>
//             </div>

//             <div className="mt-6">
//               <p className="mb-3 text-sm font-medium text-white">
//                 Your Rating
//               </p>

//               <div className="flex gap-2">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                   <button
//                     key={star}
//                     type="button"
//                     disabled={savingReview}
//                     onClick={() => setRating(star)}
//                     className={`text-3xl transition ${
//                       star <= rating ? "text-amber-400" : "text-gray-600"
//                     }`}
//                     aria-label={`Rate ${star} out of 5`}
//                   >
//                     ★
//                   </button>
//                 ))}
//               </div>

//               <p className="mt-2 text-xs text-[#A1A1AA]">
//                 {rating} out of 5 stars
//               </p>
//             </div>

//             <div className="mt-6">
//               <label
//                 htmlFor="review-comment"
//                 className="mb-2 block text-sm font-medium text-white"
//               >
//                 Your Review
//               </label>

//               <textarea
//                 id="review-comment"
//                 value={comment}
//                 onChange={(event) => setComment(event.target.value)}
//                 placeholder="Share your experience with this product..."
//                 rows={5}
//                 disabled={savingReview}
//                 className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0B12] p-3 text-sm text-white outline-none placeholder:text-[#71717A] focus:border-[#8B5CF6]"
//               />
//             </div>

//             {reviewError && (
//               <p className="mt-3 text-sm text-red-400">{reviewError}</p>
//             )}

//             {success && (
//               <p className="mt-3 text-sm text-emerald-400">{success}</p>
//             )}

//             <div className="mt-6 flex gap-3">
//               <button
//                 onClick={() => setSelectedProduct(null)}
//                 disabled={savingReview}
//                 className="flex-1 rounded-lg border border-white/10 py-3 text-sm font-medium text-[#A1A1AA] hover:bg-white/[0.05] disabled:opacity-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={handleSubmitReview}
//                 disabled={savingReview}
//                 className="flex-1 rounded-lg bg-[#8B5CF6] py-3 text-sm font-medium text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {savingReview ? "Saving..." : "Submit Review"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { getBuyerOrders, BuyerOrder } from "@/services/order.service";
import {
  getBuyerReviews,
  createReview,
  updateReview,
  BuyerReview,
} from "@/services/review.service";
import { downloadProduct } from "@/services/product.service";

export default function MyPurchasesPage() {
  const { data: session, isPending } = useSession();

  const [orders, setOrders] = useState<BuyerOrder[]>([]);
  const [reviews, setReviews] = useState<BuyerReview[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<BuyerOrder | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<{
    productId: string;
    productName: string;
  } | null>(null);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingReview, setSavingReview] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [success, setSuccess] = useState("");

  const buyerId = session?.user?.id;

  const fetchPurchases = async () => {
    if (!buyerId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const [orderData, reviewData] = await Promise.all([
        getBuyerOrders(buyerId),
        getBuyerReviews(buyerId),
      ]);

      setOrders(orderData);
      setReviews(reviewData);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to load purchases"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isPending) fetchPurchases();
  }, [buyerId, isPending]);

  const totalSpent = orders
    .filter((order) => order.paymentStatus === "paid")
    .reduce((total, order) => total + order.totalAmount, 0);

  const getPaymentStyle = (status: BuyerOrder["paymentStatus"]) => {
    if (status === "paid") return "bg-emerald-500/10 text-emerald-400";
    if (status === "failed") return "bg-red-500/10 text-red-400";
    return "bg-amber-500/10 text-amber-400";
  };

  const getOrderStyle = (status: BuyerOrder["orderStatus"]) => {
    if (status === "completed") return "bg-emerald-500/10 text-emerald-400";
    if (status === "cancelled") return "bg-red-500/10 text-red-400";
    return "bg-amber-500/10 text-amber-400";
  };

  const getProductReview = (productId: string) => {
    return reviews.find((review) => review.productId === productId);
  };

  const handleDownload = async (productId: string) => {
    if (!buyerId || downloadingId) return;

    try {
      setDownloadingId(productId);
      const { downloadUrl } = await downloadProduct(productId, buyerId);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Failed to download product"
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const openReviewModal = (
    productId: string,
    productName: string
  ) => {
    const existingReview = getProductReview(productId);

    setSelectedProduct({ productId, productName });
    setRating(existingReview?.rating || 5);
    setComment(existingReview?.comment || "");
    setReviewError("");
    setSuccess("");
  };

  const handleSubmitReview = async () => {
    if (!buyerId || !selectedProduct) return;

    if (!comment.trim()) {
      setReviewError("Please write a review comment.");
      return;
    }

    try {
      setSavingReview(true);
      setReviewError("");
      setSuccess("");

      const existingReview = getProductReview(selectedProduct.productId);
      

      if (existingReview) {
        await updateReview(existingReview._id, {
          buyerId,
          rating,
          comment: comment.trim(),
        });
      } else {
        await createReview({
          buyerId,
          productId: selectedProduct.productId,
          rating,
          comment: comment.trim(),
        });
      }

      const updatedReviews = await getBuyerReviews(buyerId);
      setReviews(updatedReviews);

      setSuccess("Your review has been saved successfully.");

      setTimeout(() => {
        setSelectedProduct(null);
        setSuccess("");
      }, 1000);
    } catch (error) {
      setReviewError(
        error instanceof Error ? error.message : "Failed to save review"
      );
    } finally {
      setSavingReview(false);
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B12] text-[#A1A1AA]">
        Loading purchases...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0B0B12] p-4 sm:p-6">
        <div className="rounded-xl border border-red-500/20 bg-[#151522] p-6 text-red-400">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6">
      <div>
        <h1 className="text-2xl font-bold text-white">My Purchases</h1>
        <p className="mt-1 text-sm text-[#A1A1AA]">
          Track your orders, payments, and purchased digital products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
          <p className="text-sm text-[#A1A1AA]">Total Orders</p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            {orders.length}
          </h2>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
          <p className="text-sm text-[#A1A1AA]">Total Spent</p>
          <h2 className="mt-2 text-2xl font-bold text-[#C4B5FD]">
            ${totalSpent.toFixed(2)}
          </h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
        <div className="border-b border-white/[0.08] p-5">
          <h2 className="font-semibold text-white">Order History</h2>
          <p className="mt-1 text-sm text-[#71717A]">
            View your purchase history and order details.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-[#A1A1AA]">
              You haven't made any purchases yet.
            </p>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/[0.03] text-[#A1A1AA]">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Purchase Date</th>
                    <th className="p-4">Purchased Products</th>
                    <th className="p-4">Total Amount</th>
                    <th className="p-4">Payment Status</th>
                    <th className="p-4">Order Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr
                      key={order._id}
                      className="border-t border-white/[0.06] text-white transition hover:bg-white/[0.02]"
                    >
                      <td className="p-4 font-mono text-xs text-[#A1A1AA]">
                        #{order._id.slice(-8)}
                      </td>
                      <td className="whitespace-nowrap p-4 text-[#A1A1AA]">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4">
                        <div className="max-w-[260px] space-y-3">
                          {order.items.map((item) => {
                            const review = getProductReview(item.productId);

                            return (
                              <div key={item.productId}>
                                <p className="truncate">
                                  {item.productName} × {item.quantity}
                                </p>

                                {order.paymentStatus === "paid" && (
                                  <div className="mt-1 flex flex-wrap items-center gap-3">
                                    <button
                                      onClick={() => handleDownload(item.productId)}
                                      disabled={downloadingId === item.productId}
                                      className="text-xs font-medium text-emerald-400 hover:text-emerald-300 disabled:opacity-50"
                                    >
                                      {downloadingId === item.productId
                                        ? "Downloading..."
                                        : "↓ Download"}
                                    </button>

                                    <button
                                      onClick={() =>
                                        openReviewModal(
                                          item.productId,
                                          item.productName
                                        )
                                      }
                                      className="text-xs font-medium text-[#C4B5FD] hover:text-white"
                                    >
                                      {review ? "Edit Review" : "★ Review Product"}
                                    </button>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </td>
                      <td className="whitespace-nowrap p-4 font-semibold">
                        ${order.totalAmount.toFixed(2)}
                      </td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getPaymentStyle(order.paymentStatus)}`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getOrderStyle(order.orderStatus)}`}
                        >
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="whitespace-nowrap font-medium text-[#C4B5FD] transition hover:text-[#8B5CF6]"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4 p-4 lg:hidden">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="space-y-4 rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-[#A1A1AA]">
                        Order #{order._id.slice(-8)}
                      </p>
                      <p className="mt-1 text-xs text-[#71717A]">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="font-semibold text-white">
                      ${order.totalAmount.toFixed(2)}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm text-white">
                    {order.items.map((item) => {
                      const review = getProductReview(item.productId);

                      return (
                        <div key={item.productId}>
                          <p>{item.productName} × {item.quantity}</p>

                          {order.paymentStatus === "paid" && (
                            <div className="mt-1 flex flex-wrap items-center gap-3">
                              <button
                                onClick={() => handleDownload(item.productId)}
                                disabled={downloadingId === item.productId}
                                className="text-xs font-medium text-emerald-400 hover:text-emerald-300 disabled:opacity-50"
                              >
                                {downloadingId === item.productId
                                  ? "Downloading..."
                                  : "↓ Download"}
                              </button>

                              <button
                                onClick={() =>
                                  openReviewModal(
                                    item.productId,
                                    item.productName
                                  )
                                }
                                className="text-xs font-medium text-[#C4B5FD] hover:text-white"
                              >
                                {review ? "Edit Review" : "★ Review Product"}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getPaymentStyle(order.paymentStatus)}`}
                    >
                      Payment: {order.paymentStatus}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getOrderStyle(order.orderStatus)}`}
                    >
                      Order: {order.orderStatus}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="text-sm font-medium text-[#C4B5FD] hover:text-[#8B5CF6]"
                  >
                    View Details →
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {selectedOrder && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Order Details
                </h2>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  Purchase and payment summary
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg px-3 py-1 text-2xl text-[#A1A1AA] hover:bg-white/[0.05] hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm">
              <div>
                <p className="text-[#A1A1AA]">Order ID</p>
                <p className="mt-1 break-all font-mono text-xs text-white">
                  {selectedOrder._id}
                </p>
              </div>

              <div>
                <p className="text-[#A1A1AA]">Purchase Date</p>
                <p className="mt-1 text-white">
                  {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="mb-3 text-[#A1A1AA]">Purchased Products</p>
                {selectedOrder.items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex justify-between gap-3 border-b border-white/[0.06] py-3"
                  >
                    <div>
                      <p className="text-white">{item.productName}</p>
                      <p className="mt-1 text-xs text-[#71717A]">
                        Quantity: {item.quantity}
                      </p>
                      {selectedOrder.paymentStatus === "paid" && (
                        <button
                          onClick={() => handleDownload(item.productId)}
                          disabled={downloadingId === item.productId}
                          className="mt-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 disabled:opacity-50"
                        >
                          {downloadingId === item.productId
                            ? "Downloading..."
                            : "↓ Download File"}
                        </button>
                      )}
                    </div>
                    <p className="whitespace-nowrap text-white">
                      ${item.finalPrice.toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-white/[0.08] pt-4">
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Subtotal</span>
                  <span>${selectedOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Discount</span>
                  <span>-${selectedOrder.discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-white/[0.08] pt-3 font-semibold text-[#C4B5FD]">
                  <span>Total Amount</span>
                  <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-[#0B0B12] p-3">
                  <p className="text-xs text-[#A1A1AA]">Payment Status</p>
                  <p className="mt-2 font-medium capitalize text-white">
                    {selectedOrder.paymentStatus}
                  </p>
                </div>
                <div className="rounded-lg bg-[#0B0B12] p-3">
                  <p className="text-xs text-[#A1A1AA]">Order Status</p>
                  <p className="mt-2 font-medium capitalize text-white">
                    {selectedOrder.orderStatus}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0B0B12] p-4">
                <h3 className="mb-3 font-semibold text-white">
                  Transaction Information
                </h3>

                <div className="space-y-2 text-sm">
                  <p className="text-[#A1A1AA]">
                    Transaction ID:{" "}
                    <span className="break-all text-white">
                      {selectedOrder.payment?.transactionId || "Not available yet"}
                    </span>
                  </p>

                  <p className="text-[#A1A1AA]">
                    Payment Gateway:{" "}
                    <span className="text-white">
                      {selectedOrder.payment?.paymentGateway || "N/A"}
                    </span>
                  </p>

                  <p className="text-[#A1A1AA]">
                    Payment Status:{" "}
                    <span className="text-white">
                      {selectedOrder.payment?.paymentStatus || selectedOrder.paymentStatus}
                    </span>
                  </p>

                  <p className="text-[#A1A1AA]">
                    Validation Date:{" "}
                    <span className="text-white">
                      {selectedOrder.payment?.validationDate
                        ? new Date(selectedOrder.payment.validationDate).toLocaleString()
                        : "Not validated yet"}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-6 w-full rounded-lg bg-[#8B5CF6] py-3 font-medium text-white transition hover:bg-[#7C3AED]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !savingReview && setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#151522] p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {getProductReview(selectedProduct.productId)
                    ? "Edit Your Review"
                    : "Review Product"}
                </h2>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  {selectedProduct.productName}
                </p>
              </div>

              <button
                disabled={savingReview}
                onClick={() => setSelectedProduct(null)}
                className="text-2xl text-[#A1A1AA] hover:text-white disabled:opacity-50"
              >
                ×
              </button>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-medium text-white">
                Your Rating
              </p>

              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    disabled={savingReview}
                    onClick={() => setRating(star)}
                    className={`text-3xl transition ${
                      star <= rating ? "text-amber-400" : "text-gray-600"
                    }`}
                    aria-label={`Rate ${star} out of 5`}
                  >
                    ★
                  </button>
                ))}
              </div>

              <p className="mt-2 text-xs text-[#A1A1AA]">
                {rating} out of 5 stars
              </p>
            </div>

            <div className="mt-6">
              <label
                htmlFor="review-comment"
                className="mb-2 block text-sm font-medium text-white"
              >
                Your Review
              </label>

              <textarea
                id="review-comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Share your experience with this product..."
                rows={5}
                disabled={savingReview}
                className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0B12] p-3 text-sm text-white outline-none placeholder:text-[#71717A] focus:border-[#8B5CF6]"
              />
            </div>

            {reviewError && (
              <p className="mt-3 text-sm text-red-400">{reviewError}</p>
            )}

            {success && (
              <p className="mt-3 text-sm text-emerald-400">{success}</p>
            )}

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setSelectedProduct(null)}
                disabled={savingReview}
                className="flex-1 rounded-lg border border-white/10 py-3 text-sm font-medium text-[#A1A1AA] hover:bg-white/[0.05] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmitReview}
                disabled={savingReview}
                className="flex-1 rounded-lg bg-[#8B5CF6] py-3 text-sm font-medium text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {savingReview ? "Saving..." : "Submit Review"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



