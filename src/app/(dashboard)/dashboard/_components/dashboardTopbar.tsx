// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { UserRound, House } from "lucide-react";
// // import { authClient } from "@/lib/auth-client";
// import { SidebarTrigger } from "@/components/ui/sidebar";

// export default function DashboardTopbar() {
// //   const { data: session, isPending } = authClient.useSession();

// //   if (isPending) {
// //     return <div className="h-20 animate-pulse bg-[#02112f]" />;
// //   }

// //   if (!session?.user) return null;

// //   const user = session.user;

//   return (
//     <header className="sticky top-0 z-40 w-full bg-[#02112f] px-4 py-4 sm:px-6">
//       <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#345071] bg-[#1B3658] p-3 shadow-lg sm:px-5">
//         <div className="flex min-w-0 items-center gap-3">
//           <SidebarTrigger className="border-0 bg-transparent text-white hover:bg-[#172F50] hover:text-white"/>
//           {/* <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#45617F] bg-[#264669]">
//             {user.image ? (
//               <Image src={user.image} alt={user.name || "User"} fill sizes="44px" unoptimized className="object-cover" />
//             ) : (
//               <UserRound size={23} className="text-blue-300" />
//             )}
//           </div>

//           <div className="min-w-0">
//             <h2 className="truncate text-sm font-semibold text-white sm:text-base">{user.name}</h2>
//             <p className="text-xs capitalize text-blue-400">{user.role || "User"}</p>
//           </div> */}
//         </div>

//         <Link href="/" className="flex shrink-0 items-center gap-2 rounded-xl bg-[#264669] px-3 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600 sm:px-4">
//           <House size={17} />
//           <span className="hidden sm:inline">Back to Home</span>
//           <span className="sm:hidden">Home</span>
//         </Link>
//       </div>
//     </header>
//   );
// }

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  House,
  LayoutDashboard,
  LogOut,
  UserRound,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { SidebarTrigger } from "@/components/ui/sidebar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const dashboardPaths = {
  buyer: "/dashboard/buyer",
  seller: "/dashboard/seller",
  admin: "/dashboard/admin",
} as const;

export default function DashboardTopbar() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <header className="sticky top-0 z-40 h-[76px] border-b border-white/10 bg-[#0B0B12]/95 px-4 backdrop-blur-xl sm:px-6" />
    );
  }

  if (!session?.user) return null;

  const user = session.user;
  const role = user.role ?? "buyer";
  const dashboardPath = dashboardPaths[role];

  const handleLogout = async () => {
    await authClient.signOut();
    router.replace("/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0B0B12]/90 px-4 py-3 backdrop-blur-xl sm:px-6">
      <div className="flex h-12 items-center justify-between gap-3">
        {/* Left Side */}
        <SidebarTrigger className="h-10 w-10 rounded-xl border border-[#8B5CF6]/20 bg-[#211A35] text-[#C4B5FD] hover:bg-[#2D1B69] hover:text-white" />

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <div
            title="Notifications"
            aria-label="Notifications"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#151522] text-[#C4B5FD]"
          >
            <Bell size={19} />
          </div>

          {/* Back to Home */}
          <Link
            href="/"
            className="flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-[#151522] px-3 text-sm font-medium text-[#D4D4DC] transition hover:border-[#8B5CF6]/50 hover:bg-[#211A35] hover:text-white"
          >
            <House size={17} />
            <span className="hidden sm:inline">Home</span>
          </Link>

          {/* Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  className="flex h-10 items-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-[#2D1B69] px-2.5 text-white transition hover:bg-[#3B2580]"
                >
                  <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-[#8B5CF6]">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name || "User"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound size={17} />
                    )}
                  </div>

                  <span className="hidden max-w-28 truncate text-sm font-medium sm:block">
                    {user.name}
                  </span>

                  <ChevronDown size={16} className="text-[#C4B5FD]" />
                </button>
              }
            />
            <DropdownMenuContent
              align="end"
              className="w-60 border border-white/10 bg-[#151522] p-2 text-white"
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel className="px-3 py-2">
                  <p className="truncate text-sm font-semibold text-white">
                    {user.name}
                  </p>

                  <p className="truncate text-xs font-normal text-[#A1A1AA]">
                    {user.email}
                  </p>

                  <p className="mt-1 text-xs capitalize text-[#C4B5FD]">
                    {role} account
                  </p>
                </DropdownMenuLabel>
              </DropdownMenuGroup>

              <DropdownMenuSeparator className="bg-white/10" />

              <DropdownMenuItem
                onClick={() => router.push(dashboardPath)}
                className="cursor-pointer gap-2 rounded-lg focus:bg-[#2D1B69] focus:text-white"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-white/10" />

              <DropdownMenuItem
                onClick={handleLogout}
                className="cursor-pointer gap-2 rounded-lg text-red-400 focus:bg-red-500/10 focus:text-red-400"
              >
                <LogOut size={16} />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
