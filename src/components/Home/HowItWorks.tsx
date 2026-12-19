import { Download, Search, ShieldCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Browse & Filter",
    description:
      "Search templates, UI kits, and source code by category, price range, file type, or rating.",
    icon: Search,
  },
  {
    step: "02",
    title: "Secure Payment",
    description:
      "Check out safely with Stripe and receive instant order confirmation on your account.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Instant Download",
    description:
      "Access and download your purchased digital files anytime from your Buyer Dashboard.",
    icon: Download,
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-[#0B0B12] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A78BFA] sm:text-sm">
            Simple Process
          </p>
          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            How PixelMart Works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#A1A1AA] sm:text-base">
            Go from discovering the right digital asset to downloading it in three
            easy steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#151522] p-6 transition hover:border-[#8B5CF6]/40"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#8B5CF6]/15 text-[#C4B5FD]">
                      <Icon size={20} />
                    </div>
                    <span className="text-sm font-bold text-[#8B5CF6]">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
