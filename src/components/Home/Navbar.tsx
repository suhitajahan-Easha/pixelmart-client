
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "Explore Products", href: "/explore" },
  { name: "Become a Seller", href: "/become-a-seller" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B12]">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5">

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
            <rect x="25" y="27" width="7" height="7" rx="1.5" fill="#C4B5FD" />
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

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-4 md:flex">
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
          </div>
        </div>
      )}
    </nav>
  );
}
