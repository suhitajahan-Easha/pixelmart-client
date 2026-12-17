
// "use client";

// import {
//   Users,
//   Store,
//   UserRound,
//   Package,
//   Clock,
//   ShoppingBag,
//   DollarSign,
//   TrendingUp,
//   ChartNoAxesCombined,
//   ChartPie,
// } from "lucide-react";

// const stats = [
//   {
//     title: "Total Users",
//     value: "—",
//     description: "All registered accounts",
//     icon: Users,
//   },
//   {
//     title: "Total Sellers",
//     value: "—",
//     description: "Approved seller accounts",
//     icon: Store,
//   },
//   {
//     title: "Total Buyers",
//     value: "—",
//     description: "Registered buyer accounts",
//     icon: UserRound,
//   },
//   {
//     title: "Total Products",
//     value: "—",
//     description: "All submitted products",
//     icon: Package,
//   },
//   {
//     title: "Pending Approvals",
//     value: "—",
//     description: "Awaiting admin review",
//     icon: Clock,
//   },
//   {
//     title: "Total Orders",
//     value: "—",
//     description: "All marketplace orders",
//     icon: ShoppingBag,
//   },
//   {
//     title: "Verified Gross Revenue",
//     value: "—",
//     description: "From verified payments",
//     icon: DollarSign,
//   },
// ];

// const chartCards = [
//   {
//     title: "Monthly Sales",
//     description: "Order volume over the last 12 months",
//     icon: TrendingUp,
//   },
//   {
//     title: "Monthly Revenue",
//     description: "Verified revenue over the last 12 months",
//     icon: ChartNoAxesCombined,
//   },
//   {
//     title: "User Registrations",
//     description: "New user registrations over time",
//     icon: Users,
//   },
//   {
//     title: "Product Categories",
//     description: "Distribution of approved products",
//     icon: ChartPie,
//   },
// ];

// export default function AdminDashboardPage() {
//   return (
//     <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">

//       {/* Page Heading */}
//       <div>
//         <p className="mb-2 text-sm font-medium text-[#A78BFA]">
//           ADMIN PANEL
//         </p>

//         <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
//           Dashboard Overview
//         </h1>

//         <p className="mt-2 text-sm text-[#A1A1AA]">
//           Monitor your marketplace performance and activities.
//         </p>
//       </div>

//       {/* Statistics */}
//       <section>
//         <div className="mb-4">
//           <h2 className="text-lg font-semibold">Platform Statistics</h2>
//           <p className="mt-1 text-sm text-[#71717A]">
//             Overview of your marketplace
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//           {stats.map((stat) => {
//             const Icon = stat.icon;

//             return (
//               <div
//                 key={stat.title}
//                 className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 transition hover:border-[#8B5CF6]/40"
//               >
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm font-medium text-[#A1A1AA]">
//                     {stat.title}
//                   </p>

//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D1B69]">
//                     <Icon size={19} className="text-[#C4B5FD]" />
//                   </div>
//                 </div>

//                 <h3 className="mt-5 text-3xl font-bold tracking-tight">
//                   {stat.value}
//                 </h3>

//                 <p className="mt-2 text-xs text-[#71717A]">
//                   {stat.description}
//                 </p>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* Analytics Charts */}
//       <section>
//         <div className="mb-4">
//           <h2 className="text-lg font-semibold">Analytics & Reports</h2>
//           <p className="mt-1 text-sm text-[#71717A]">
//             Marketplace performance and growth insights
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
//           {chartCards.map((chart) => {
//             const Icon = chart.icon;

//             return (
//               <div
//                 key={chart.title}
//                 className="flex min-h-[280px] flex-col rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6"
//               >
//                 <div className="flex items-start gap-3">
//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
//                     <Icon size={19} className="text-[#C4B5FD]" />
//                   </div>

//                   <div>
//                     <h3 className="font-semibold">{chart.title}</h3>
//                     <p className="mt-1 text-xs text-[#71717A]">
//                       {chart.description}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex flex-1 flex-col items-center justify-center text-center">
//                   <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#211A35]">
//                     <Icon size={25} className="text-[#8B5CF6]" />
//                   </div>

//                   <p className="text-sm font-medium text-[#D4D4DC]">
//                     No analytics data available
//                   </p>

//                   <p className="mt-1 max-w-xs text-xs text-[#71717A]">
//                     Analytics will appear here when real marketplace data is connected.
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Store,
  UserRound,
  Package,
  Clock,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  ChartNoAxesCombined,
  ChartPie,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

interface DashboardStatistics {
  users: {
    totalUsers: number;
    totalSellers: number;
    totalBuyers: number;
  };
  products: {
    totalProducts: number;
    pendingProducts: number;
    approvedProducts: number;
    rejectedProducts: number;
    archivedProducts: number;
  };
}

export default function AdminDashboardPage() {
  const [statistics, setStatistics] =
    useState<DashboardStatistics | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const response = await apiFetch<DashboardStatistics>(
          "/admin/dashboard/statistics"
        );

        setStatistics(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard statistics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  const stats = [
    {
      title: "Total Users",
      value: statistics?.users.totalUsers,
      description: "All registered accounts",
      icon: Users,
    },
    {
      title: "Total Sellers",
      value: statistics?.users.totalSellers,
      description: "Registered seller accounts",
      icon: Store,
    },
    {
      title: "Total Buyers",
      value: statistics?.users.totalBuyers,
      description: "Registered buyer accounts",
      icon: UserRound,
    },
    {
      title: "Total Products",
      value: statistics?.products.totalProducts,
      description: "All submitted products",
      icon: Package,
    },
    {
      title: "Pending Approvals",
      value: statistics?.products.pendingProducts,
      description: "Awaiting admin review",
      icon: Clock,
    },
    {
      title: "Total Orders",
      value: "—",
      description: "All marketplace orders",
      icon: ShoppingBag,
    },
    {
      title: "Verified Gross Revenue",
      value: "—",
      description: "From verified payments",
      icon: DollarSign,
    },
  ];

  const chartCards = [
    {
      title: "Monthly Sales",
      description: "Order volume over the last 12 months",
      icon: TrendingUp,
    },
    {
      title: "Monthly Revenue",
      description: "Verified revenue over the last 12 months",
      icon: ChartNoAxesCombined,
    },
    {
      title: "User Registrations",
      description: "New user registrations over time",
      icon: Users,
    },
    {
      title: "Product Categories",
      description: "Distribution of approved products",
      icon: ChartPie,
    },
  ];

  return (
    <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div>
        <p className="mb-2 text-sm font-medium text-[#A78BFA]">
          ADMIN PANEL
        </p>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-sm text-[#A1A1AA]">
          Monitor your marketplace performance and activities.
        </p>
      </div>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Platform Statistics</h2>
          <p className="mt-1 text-sm text-[#71717A]">
            Overview of your marketplace
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 transition hover:border-[#8B5CF6]/40"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-[#A1A1AA]">
                    {stat.title}
                  </p>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D1B69]">
                    <Icon size={19} className="text-[#C4B5FD]" />
                  </div>
                </div>

                <h3 className="mt-5 text-3xl font-bold tracking-tight">
                  {loading ? "..." : stat.value ?? "—"}
                </h3>

                <p className="mt-2 text-xs text-[#71717A]">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Analytics Charts */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Analytics & Reports</h2>
          <p className="mt-1 text-sm text-[#71717A]">
            Marketplace performance and growth insights
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {chartCards.map((chart) => {
            const Icon = chart.icon;

            return (
              <div
                key={chart.title}
                className="flex min-h-[280px] flex-col rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                    <Icon size={19} className="text-[#C4B5FD]" />
                  </div>

                  <div>
                    <h3 className="font-semibold">{chart.title}</h3>
                    <p className="mt-1 text-xs text-[#71717A]">
                      {chart.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#211A35]">
                    <Icon size={25} className="text-[#8B5CF6]" />
                  </div>

                  <p className="text-sm font-medium text-[#D4D4DC]">
                    No analytics data available
                  </p>

                  <p className="mt-1 max-w-xs text-xs text-[#71717A]">
                    Analytics will appear here when real marketplace data is connected.
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
