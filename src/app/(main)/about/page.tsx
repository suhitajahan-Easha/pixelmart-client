import Link from "next/link";
import { ArrowRight, Download, ShieldCheck, Sparkles, Users } from "lucide-react";

const highlights = [
  {
    title: "Curated Digital Assets",
    description:
      "Every product is reviewed before going live so buyers get reliable templates, UI kits, code packages, and creative resources.",
    icon: Sparkles,
  },
  {
    title: "Secure Stripe Checkout",
    description:
      "Payments are processed and verified through Stripe with instant access to purchased files in your dashboard.",
    icon: ShieldCheck,
  },
  {
    title: "Creator-First Marketplace",
    description:
      "Independent creators keep 90% of every sale and track real-time analytics, sales, and earnings in one place.",
    icon: Users,
  },
  {
    title: "Instant & Reliable Downloads",
    description:
      "Purchased digital files are stored privately and delivered via secure download links whenever you need them.",
    icon: Download,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0B0B12] py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl space-y-12 px-5">
        {/* Header */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#151522] p-7 sm:p-10 lg:p-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#A78BFA] sm:text-sm">
            About PixelMart
          </p>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Empowering Creators & Builders With Quality Digital Products
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#A1A1AA] sm:text-base">
            PixelMart is a multi-vendor digital marketplace built for designers,
            developers, and independent creators to publish, discover, purchase,
            and securely download digital assets.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/explore-product"
              className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
            >
              Explore Products
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/become-a-seller"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-[#E4E4E7] transition hover:border-[#8B5CF6]/40 hover:text-white"
            >
              Become a Seller
            </Link>
          </div>
        </section>

        {/* Highlights */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.08] bg-[#151522] p-6 transition hover:border-[#8B5CF6]/40"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#2D1B69] text-[#C4B5FD]">
                  <Icon size={20} />
                </div>
                <h2 className="text-lg font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
