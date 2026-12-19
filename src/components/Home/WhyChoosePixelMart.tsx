
const features = [
  {
    icon: "🛡️",
    title: "Secure Purchases",
    description:
      "Shop confidently with secure payment processing.",
  },
  {
    icon: "⚡",
    title: "Instant Downloads",
    description:
      "Access your purchased digital products instantly.",
  },
  {
    icon: "🛍️",
    title: "Creator-Friendly Tools",
    description:
      "Manage products, sales and earnings with ease.",
  },
  {
    icon: "ℹ️",
    title: "Transparent Information",
    description:
      "Explore clear product details, previews and reviews.",
  },
];

const WhyChoosePixelMart = () => {
  return (
    <section className="bg-[#0B0B12] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#A78BFA]">
            Why PixelMart
          </p>

          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Why Choose PixelMart?
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#A1A1AA] sm:text-base">
            Everything you need for a seamless digital marketplace
            experience.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2D1B69] text-2xl transition-transform duration-300 hover:scale-110 sm:h-16 sm:w-16 sm:text-3xl">
                {feature.icon}
              </div>

              <h3 className="text-sm font-semibold text-white sm:text-base lg:text-lg">
                {feature.title}
              </h3>

              <p className="mt-2 max-w-[240px] text-xs leading-5 text-[#A1A1AA] sm:text-sm sm:leading-6">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoosePixelMart;
