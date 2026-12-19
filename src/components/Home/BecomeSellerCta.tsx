import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const benefits = [
  "Keep 90% net earnings on every sale",
  "Upload digital files & manage products easily",
  "Track real-time sales & revenue in your dashboard",
];

const BecomeSellerCta = () => {
  return (
    <section className="bg-[#0B0B12] pb-16 pt-4 sm:pb-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="relative overflow-hidden rounded-2xl border border-[#8B5CF6]/30 bg-gradient-to-br from-[#1A162D] via-[#151522] to-[#0B0B12] p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 px-3 py-1 text-xs font-medium text-[#C4B5FD]">
                <Sparkles size={14} />
                FOR DIGITAL CREATORS
              </span>

              <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                Turn Your Digital Creations Into Income
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#A1A1AA] sm:text-base">
                Join independent designers and developers selling templates, UI
                kits, graphics, and code packages to buyers worldwide.
              </p>

              <ul className="mt-6 space-y-2.5">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2.5 text-sm text-[#E4E4E7]"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-[#A78BFA]"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Actions */}
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
              <Link
                href="/become-a-seller"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED] sm:w-auto lg:w-64"
              >
                Become a Seller
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/explore-product"
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-[#E4E4E7] transition hover:border-[#8B5CF6]/40 hover:text-white sm:w-auto lg:w-64"
              >
                Explore Marketplace
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BecomeSellerCta;
