
// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useState } from "react";
// import { Menu, X } from "lucide-react";

// const links = [
//   { name: "Home", href: "/" },
//   { name: "Explore Products", href: "/explore" },
//   { name: "Become a Seller", href: "/become-a-seller" },
// ];

// export default function Navbar() {
//   const pathname = usePathname();
//   const [isOpen, setIsOpen] = useState(false);

//   const isActive = (href: string) => {
//     if (href === "/") return pathname === "/";
//     return pathname === href || pathname.startsWith(`${href}/`);
//   };

//   return (
//     <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B12]">
//       <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5">

//         {/* Logo */}
//         <Link href="/" className="flex items-center gap-2">
//           <svg
//             width="38"
//             height="38"
//             viewBox="0 0 40 40"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M9 32V8H23C29 8 32 11.5 32 17C32 22.5 29 26 23 26H17"
//               stroke="#8B5CF6"
//               strokeWidth="5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//             <rect x="25" y="27" width="7" height="7" rx="1.5" fill="#C4B5FD" />
//           </svg>

//           <span className="text-2xl font-bold tracking-tight">
//             <span className="text-white">Pixel</span>
//             <span className="text-[#8B5CF6]">Mart</span>
//           </span>
//         </Link>

//         {/* Desktop Navigation */}
//         <div className="hidden items-center gap-8 md:flex">
//           {links.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className={`relative py-2 text-sm font-medium transition ${
//                 isActive(link.href)
//                   ? "text-[#C4B5FD] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#8B5CF6]"
//                   : "text-[#D4D4DC] hover:text-[#C4B5FD]"
//               }`}
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>

//         {/* Desktop Auth Buttons */}
//         <div className="hidden items-center gap-4 md:flex">
//           <Link
//             href="/login"
//             className="text-sm font-medium text-[#D4D4DC] transition hover:text-[#C4B5FD]"
//           >
//             Login
//           </Link>

//           <Link
//             href="/register"
//             className="rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
//           >
//             Register
//           </Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="rounded-lg p-2 text-[#D4D4DC] transition hover:bg-white/10 md:hidden"
//           aria-label="Toggle navigation menu"
//           aria-expanded={isOpen}
//         >
//           {isOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <div className="border-t border-white/10 bg-[#0B0B12] px-5 py-5 md:hidden">
//           <div className="flex flex-col gap-3">
//             {links.map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setIsOpen(false)}
//                 className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
//                   isActive(link.href)
//                     ? "bg-[#8B5CF6]/10 text-[#C4B5FD]"
//                     : "text-[#D4D4DC] hover:bg-white/5 hover:text-[#C4B5FD]"
//                 }`}
//               >
//                 {link.name}
//               </Link>
//             ))}

//             <div className="my-2 border-t border-white/10" />

//             <Link
//               href="/login"
//               onClick={() => setIsOpen(false)}
//               className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#D4D4DC] hover:bg-white/5"
//             >
//               Login
//             </Link>

//             <Link
//               href="/register"
//               onClick={() => setIsOpen(false)}
//               className="rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
//             >
//               Register
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  UserRound,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  ShoppingCart,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { getCart } from "@/lib/cart";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const links = [
  { name: "Home", href: "/" },
  { name: "Explore Products", href: "/explore-product" },
  { name: "Become a Seller", href: "/become-a-seller" },
];

const dashboardPaths = {
  buyer: "/dashboard/buyer",
  seller: "/dashboard/seller",
  admin: "/dashboard/admin",
} as const;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = user?.role ?? "buyer";
  const dashboardPath = dashboardPaths[role];

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const refreshCartCount = () => {
      setCartCount(getCart(user?.id).length);
    };

    refreshCartCount();
    window.addEventListener("storage", refreshCartCount);
    window.addEventListener("pixelmart-cart-updated", refreshCartCount);

    return () => {
      window.removeEventListener("storage", refreshCartCount);
      window.removeEventListener("pixelmart-cart-updated", refreshCartCount);
    };
  }, [pathname, user?.id]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    setIsOpen(false);

    try {
      await authClient.signOut();
      router.replace("/");
      router.refresh();
    } catch {
      // Keep the user informed if logout fails.
      console.error("Logout failed");
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B0B12]">
      <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between px-5">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <svg
            width="38"
            height="38"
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

          <span className="text-2xl font-bold tracking-tight">
            <span className="text-white">Pixel</span>
            <span className="text-[#8B5CF6]">Mart</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-2 text-sm font-medium transition ${
                isActive(link.href)
                  ? "text-[#C4B5FD] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#8B5CF6]"
                  : "text-[#D4D4DC] hover:text-[#C4B5FD]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Auth Actions */}
        <div className="hidden items-center gap-4 md:flex">
          {isPending ? (
            <div className="h-10 w-24 animate-pulse rounded-lg bg-[#151522]" />
          ) : user ? (
            <>
              {role === "buyer" && (
                <Link
                  href="/cart"
                  aria-label="Cart"
                  className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#151522] text-[#C4B5FD] transition hover:bg-[#2D1B69]"
                >
                  <ShoppingCart size={19} />
                  {cartCount > 0 && (
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8B5CF6] px-1 text-[11px] font-semibold text-white">
                      {cartCount}
                    </span>
                  )}
                </Link>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <button
                      type="button"
                      className="flex h-10 items-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-[#2D1B69] px-2.5 text-white transition hover:bg-[#3B2580]"
                    >
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#8B5CF6]">
                        {user.image ? (
                          <img
                            src={user.image}
                            alt={user.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <UserRound size={17} />
                        )}
                      </div>

                      <span className="max-w-28 truncate text-sm font-medium">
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
                    className="cursor-pointer gap-2 rounded-lg text-[#D4D4DC] focus:bg-[#2D1B69] focus:text-white"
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
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-[#D4D4DC] transition hover:text-[#C4B5FD]"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-[#D4D4DC] transition hover:bg-white/10 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-white/10 bg-[#0B0B12] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-3">

            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive(link.href)
                    ? "bg-[#8B5CF6]/10 text-[#C4B5FD]"
                    : "text-[#D4D4DC] hover:bg-white/5 hover:text-[#C4B5FD]"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="my-2 border-t border-white/10" />

            {!isPending && (
              user ? (
                <>
                  {/* Mobile User Info */}
                  <div className="rounded-xl border border-white/10 bg-[#151522] p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#2D1B69]">
                        {user.image ? (
                          <img
                            src={user.image}
                            alt={user.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <UserRound size={20} className="text-[#C4B5FD]" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-[#A1A1AA]">
                          {user.email}
                        </p>
                        <p className="mt-1 text-xs capitalize text-[#C4B5FD]">
                          {role} account
                        </p>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={dashboardPath}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#D4D4DC] transition hover:bg-[#2D1B69] hover:text-white"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

                  {role === "buyer" && (
                    <Link
                      href="/cart"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#D4D4DC] transition hover:bg-[#2D1B69] hover:text-white"
                    >
                      <ShoppingCart size={18} />
                      My Cart{cartCount > 0 ? ` (${cartCount})` : ""}
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#D4D4DC] hover:bg-white/5"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
                  >
                    Register
                  </Link>
                </>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
