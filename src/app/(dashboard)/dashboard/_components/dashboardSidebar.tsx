// "use client";

// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarGroup,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   useSidebar,
// } from "@/components/ui/sidebar";

// import { usePathname } from "next/navigation";
// import Link from "next/link";

// import {
//   LayoutDashboard,
//   ShoppingBag,
//   Package,
//   Heart,
//   Download,
//   CreditCard,
//   UserRound,
//   Store,
//   PlusCircle,
//   ClipboardList,
//   Wallet,
//   BarChart3,
//   Users,
//   Tags,
//   CheckCircle,
//   X,
//   Sparkles,
//   type LucideIcon,
// } from "lucide-react";

// type Role = "buyer" | "seller" | "admin";

// type MenuItem = {
//   id: string;
//   name: string;
//   url: string;
//   icon: LucideIcon;
// };

// const menuItemsByRole: Record<Role, MenuItem[]> = {
//   buyer: [
//     {
//       id: "dashboard",
//       name: "Dashboard",
//       url: "/dashboard/buyer",
//       icon: LayoutDashboard,
//     },
//     {
//       id: "purchases",
//       name: "My Purchases ",
//       url: "/dashboard/buyer/purchases",
//       icon: ShoppingBag,
//     },
//     // {
//     //   id: "downloads",
//     //   name: "My Downloads",
//     //   url: "/buyer/downloads",
//     //   icon: Download,
//     // },
//     // {
//     //   id: "wishlist",
//     //   name: "Wishlist",
//     //   url: "/buyer/wishlist",
//     //   icon: Heart,
//     // },
//     {
//       id: "reviews",
//       name: "My Reviews",
//       url: "/dashboard/buyer/reviews",
//       icon: CreditCard,
//     },
//     {
//       id: "profile",
//       name: "Profile",
//       url: "/dashboard/buyer/profile",
//       icon: UserRound,
//     },
//   ],

//   seller: [
//     {
//       id: "dashboard",
//       name: "Dashboard",
//       url: "/dashboard/seller",
//       icon: LayoutDashboard,
//     },
//     {
//       id: "products",
//       name: "My Products",
//       url: "/dashboard/seller/products",
//       icon: Package,
//     },
//     {
//       id: "add-product",
//       name: "Add Product",
//       url: "/dashboard/seller/products/add",
//       icon: PlusCircle,
//     },
//     {
//       id: "sales",
//       name: "Sales",
//       url: "/dashboard/seller/sales",
//       icon: ShoppingBag,
//     },
//     {
//       id: "earnings",
//       name: "Earnings",
//       url: "/dashboard/seller/earnings",
//       icon: Wallet,
//     },
//     {
//       id: "reviews",
//       name: "Reviews",
//       url: "/dashboard/seller/reviews",
//       icon: BarChart3,
//     },
//     {
//       id: "profile",
//       name: "Profile",
//       url: "/dashboard/seller/profile",
//       icon: UserRound,
//     },
//   ],

//   admin: [
//     {
//       id: "dashboard",
//       name: "Dashboard",
//       url: "/dashboard/admin",
//       icon: LayoutDashboard,
//     },
//     {
//       id: "users",
//       name: "User Management",
//       url: "/dashboard/admin/users",
//       icon: Users,
//     },
//     {
//       id: "products",
//       name: "Product Management",
//       url: "/dashboard/admin/products",
//       icon: Package,
//     },
//     {
//       id: "categories",
//       name: "Manage Categories",
//       url: "/admin/categories",
//       icon: Tags,
//     },
//     {
//       id: "applications",
//       name: "Seller Applications",
//       url: "/dashboard/admin/sellers",
//       icon: Store,
//     },
//     {
//       id: "orders",
//       name: "Order Management",
//       url: "/dashboard/admin/orders",
//       icon: ClipboardList,
//     },
//     {
//       id: "payments",
//       name: "Payment Management",
//       url: "/dashboard/admin/payments",
//       icon: CreditCard,
//     },
//     {
//       id: "reviews",
//       name: "Review Management",
//       url: "/dashboard/admin/reviews",
//       icon: CheckCircle,
//     },
//     {
//       id: "profile",
//       name: "My Profile",
//       url: "/admin/profile",
//       icon: UserRound,
//     },
//   ],
// };

// export function DashboardSidebar() {
//   const pathname = usePathname();
//   const { isMobile, setOpenMobile } = useSidebar();

//   // Temporary role until Better Auth is implemented
//   const role: Role = "buyer";

//   const menuItems = menuItemsByRole[role];

//   return (
//     <Sidebar className="!border-r !border-white/10 !bg-[#0B0B12] !text-white">
//       {/* Sidebar Header */}
//       <SidebarHeader className="!border-b !border-white/10 !bg-[#0B0B12] px-4 py-5">
//         <div className="flex items-center justify-between">
//           <Link href="/" className="flex items-center gap-2">
//             <svg
//               width="36"
//               height="36"
//               viewBox="0 0 40 40"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 d="M9 32V8H23C29 8 32 11.5 32 17C32 22.5 29 26 23 26H17"
//                 stroke="#8B5CF6"
//                 strokeWidth="5"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//               <rect
//                 x="25"
//                 y="27"
//                 width="7"
//                 height="7"
//                 rx="1.5"
//                 fill="#C4B5FD"
//               />
//             </svg>

//             <span className="text-xl font-bold tracking-tight">
//               <span className="text-white">Pixel</span>
//               <span className="text-[#8B5CF6]">Mart</span>
//             </span>
//           </Link>

//           {isMobile && (
//             <button
//               onClick={() => setOpenMobile(false)}
//               className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
//               aria-label="Close sidebar"
//             >
//               <X size={21} />
//             </button>
//           )}
//         </div>
//       </SidebarHeader>

//       {/* Sidebar Menu */}
//       <SidebarContent className="!bg-[#0B0B12] px-3 py-6">
//         <SidebarGroup>
//           <div className="mb-5 flex items-center gap-2 px-2">
//             <Sparkles size={15} className="text-[#8B5CF6]" />
//             <p className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
//               {role} Menu
//             </p>
//           </div>

//           <SidebarMenu className="gap-2">
//             {menuItems.map((item) => {
//               const isDashboard = item.id === "dashboard";

//               const isActive = isDashboard
//                 ? pathname === item.url
//                 : pathname === item.url ||
//                   pathname.startsWith(`${item.url}/`);

//               return (
//                 <SidebarMenuItem key={item.id}>
//                   <SidebarMenuButton
//                     onClick={() => setOpenMobile(false)}
//                     isActive={isActive}
//                     render={<Link href={item.url} />}
//                     className={`h-11 rounded-lg px-3 transition-all duration-200 ${
//                       isActive
//                         ? "!bg-[#8B5CF6] !text-white hover:!bg-[#7C3AED]"
//                         : "!bg-transparent !text-[#A1A1AA] hover:!bg-[#151522] hover:!text-[#C4B5FD]"
//                     }`}
//                   >
//                     <item.icon size={19} />
//                     <span>{item.name}</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               );
//             })}
//           </SidebarMenu>
//         </SidebarGroup>
//       </SidebarContent>

//       {/* Sidebar Footer */}
//       <SidebarFooter className="!border-t !border-white/10 !bg-[#0B0B12] p-4">
//         <p className="text-xs text-[#71717A]">PixelMart Dashboard</p>
//         <p className="mt-1 text-sm font-medium capitalize text-[#C4B5FD]">
//           {role} Account
//         </p>
//       </SidebarFooter>
//     </Sidebar>
//   );
// }

"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Star,
  ReceiptText,
  UserRound,
  Store,
  PlusCircle,
  Wallet,
  MessageSquareText,
  Users,
  Tags,
  CheckCircle,
  X,
  Sparkles,
  CircleDollarSign,
  type LucideIcon,
} from "lucide-react";

type Role = "buyer" | "seller" | "admin";

type MenuItem = {
  id: string;
  name: string;
  url: string;
  icon: LucideIcon;
};

const menuItemsByRole: Record<Role, MenuItem[]> = {
  buyer: [
    {
      id: "dashboard",
      name: "Dashboard",
      url: "/dashboard/buyer",
      icon: LayoutDashboard,
    },
    {
      id: "purchases",
      name: "My Purchases",
      url: "/dashboard/buyer/purchases",
      icon: ShoppingBag,
    },
    {
      id: "reviews",
      name: "My Reviews",
      url: "/dashboard/buyer/reviews",
      icon: Star,
    },
    {
      id: "profile",
      name: "Profile",
      url: "/dashboard/buyer/profile",
      icon: UserRound,
    },
  ],

  seller: [
    {
      id: "dashboard",
      name: "Dashboard",
      url: "/dashboard/seller",
      icon: LayoutDashboard,
    },
    {
      id: "products",
      name: "My Products",
      url: "/dashboard/seller/products",
      icon: Package,
    },
    {
      id: "add-product",
      name: "Add Product",
      url: "/dashboard/seller/products/add",
      icon: PlusCircle,
    },
    {
      id: "sales",
      name: "Sales",
      url: "/dashboard/seller/sales",
      icon: ShoppingBag,
    },
    {
      id: "earnings",
      name: "Earnings",
      url: "/dashboard/seller/earnings",
      icon: CircleDollarSign,
    },
    {
      id: "reviews",
      name: "Reviews",
      url: "/dashboard/seller/reviews",
      icon: MessageSquareText,
    },
    {
      id: "profile",
      name: "Profile",
      url: "/dashboard/seller/profile",
      icon: UserRound,
    },
  ],

  admin: [
    {
      id: "dashboard",
      name: "Dashboard",
      url: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      id: "users",
      name: "User Management",
      url: "/dashboard/admin/users",
      icon: Users,
    },
    {
      id: "products",
      name: "Product Management",
      url: "/dashboard/admin/products",
      icon: Package,
    },
    {
      id: "categories",
      name: "Manage Categories",
      url: "/admin/categories",
      icon: Tags,
    },
    {
      id: "applications",
      name: "Seller Applications",
      url: "/dashboard/admin/sellers",
      icon: Store,
    },
    {
      id: "orders",
      name: "Order Management",
      url: "/dashboard/admin/orders",
      icon: ShoppingBag,
    },
    {
      id: "payments",
      name: "Payment Management",
      url: "/dashboard/admin/payments",
      icon: ReceiptText,
    },
    {
      id: "reviews",
      name: "Review Management",
      url: "/dashboard/admin/reviews",
      icon: CheckCircle,
    },
    {
      id: "profile",
      name: "My Profile",
      url: "/dashboard/admin/profile",
      icon: UserRound,
    },
  ],
};

export function DashboardSidebar() {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();

  const { data: session, isPending } = authClient.useSession();

  const role = (session?.user?.role || "buyer") as Role;

  const menuItems = menuItemsByRole[role];

  if (isPending || !session) {
    return null;
  }

  return (
    <Sidebar className="!border-r !border-white/10 !bg-[#0B0B12] !text-white">
      {/* Sidebar Header */}
      <SidebarHeader className="!border-b !border-white/10 !bg-[#0B0B12] px-4 py-5">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <svg
              width="36"
              height="36"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 32V8H23C29 8 32 11.5 32 17C32 22.5 29 26 23 26H17"
                stroke="#8B5CF6"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="25"
                y="27"
                width="7"
                height="7"
                rx="1.5"
                fill="#C4B5FD"
              />
            </svg>

            <span className="text-xl font-bold tracking-tight">
              <span className="text-white">Pixel</span>
              <span className="text-[#8B5CF6]">Mart</span>
            </span>
          </Link>

          {isMobile && (
            <button
              onClick={() => setOpenMobile(false)}
              className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close sidebar"
            >
              <X size={21} />
            </button>
          )}
        </div>
      </SidebarHeader>

      {/* Sidebar Menu */}
      <SidebarContent className="!bg-[#0B0B12] px-3 py-6">
        <SidebarGroup>
          <div className="mb-5 flex items-center gap-2 px-2">
            <Sparkles size={15} className="text-[#8B5CF6]" />

            <p className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              {role} Menu
            </p>
          </div>

          <SidebarMenu className="gap-2">
            {menuItems.map((item) => {
              const isDashboard = item.id === "dashboard";

              const isActive = isDashboard
                ? pathname === item.url
                : pathname === item.url || pathname.startsWith(`${item.url}/`);

              return (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => setOpenMobile(false)}
                    isActive={isActive}
                    render={<Link href={item.url} />}
                    className={`h-11 rounded-lg border px-3 transition-all duration-200 ${
                      isActive
                        ? "bg-[#2D1B69] text-white border border-[#8B5CF6]/70 shadow-[0_0_12px_rgba(139,92,246,0.18)]"
                        : "text-[#A1A1AA] hover:bg-[#211A35] hover:text-white"
                    }`}
                  >
                    <item.icon
                      size={19}
                      className={isActive ? "text-[#C4B5FD]" : "text-[#A1A1AA]"}
                    />

                    <span>{item.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* Sidebar Footer */}
      <SidebarFooter className="!border-t !border-white/10 !bg-[#0B0B12] p-4">
        <p className="text-xs text-[#71717A]">PixelMart Dashboard</p>

        <p className="mt-1 text-sm font-medium capitalize text-[#C4B5FD]">
          {role} Account
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
