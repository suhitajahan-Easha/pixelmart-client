
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Explore Products", href: "/explore-product" },
  { name: "About", href: "/about" },
  { name: "Become a Seller", href: "/become-a-seller" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    name: "X",
    href: "#",
    icon: FaXTwitter,
  },
  {
    name: "Facebook",
    href: "#",
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    href: "#",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: FaLinkedinIn,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#151522]">
      <div className="mx-auto max-w-7xl px-5 py-14">

        {/* Brand */}
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-2">
            <svg
              width="40"
              height="40"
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

          <p className="mt-4 max-w-md text-sm leading-7 text-[#A1A1AA]">
            Discover quality digital products, explore creative resources,
            and bring your ideas to life with PixelMart.
          </p>

          <p className="mt-3 text-xs text-[#A1A1AA]">
            Support:{" "}
            <a
              href="mailto:support@pixelmart.dev"
              className="text-[#C4B5FD] transition hover:text-white"
            >
              support@pixelmart.dev
            </a>{" "}
            • Dhaka, Bangladesh
          </p>
        </div>

        {/* Quick Links */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#D4D4DC] transition hover:text-[#C4B5FD]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Social Links */}
        <div className="mt-8 flex items-center justify-center gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              aria-label={social.name}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition hover:border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white"
            >
              <social.icon size={18} />
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="my-9 border-t border-white/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row">
          <p className="text-sm text-[#A1A1AA]">
            © {new Date().getFullYear()} PixelMart. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-sm text-[#A1A1AA] transition hover:text-[#C4B5FD]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/term-conditions"
              className="text-sm text-[#A1A1AA] transition hover:text-[#C4B5FD]"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
