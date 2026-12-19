
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Code,
  Image,
  Layers,
  LayoutTemplate,
  Monitor,
  Presentation,
  Puzzle,
  Shapes,
  Type,
} from "lucide-react";

import HeroSearch from "./HeroSearch";

const categories = [
  {
    name: "Website Templates",
    description: "Ready-made website designs",
    category: "Website Templates",
    icon: LayoutTemplate,
    color: "bg-[#211A36] text-[#C4B5FD]",
  },
  {
    name: "UI Kits",
    description: "Creative UI resources",
    category: "UI Kits",
    icon: Layers,
    color: "bg-[#192C3D] text-[#93C5FD]",
  },
  {
    name: "Source Code",
    description: "Ready-to-use code",
    category: "Source Code",
    icon: Code,
    color: "bg-[#1E3029] text-[#86EFAC]",
  },
  {
    name: "Graphics & Illustrations",
    description: "Creative visual assets",
    category: "Graphics & Illustrations",
    icon: Image,
    color: "bg-[#382B1B] text-[#FCD34D]",
  },
  {
    name: "Icons",
    description: "Icon collections",
    category: "Icons",
    icon: Shapes,
    color: "bg-[#302039] text-[#D8B4FE]",
  },
  {
    name: "Fonts & Typography",
    description: "Beautiful typography",
    category: "Fonts & Typography",
    icon: Type,
    color: "bg-[#19312F] text-[#6EE7B7]",
  },
  {
    name: "Presentation Templates",
    description: "Professional slides",
    category: "Presentation Templates",
    icon: Presentation,
    color: "bg-[#302A1C] text-[#FCD34D]",
  },
  {
    name: "E-books",
    description: "Digital books and guides",
    category: "E-books",
    icon: BookOpen,
    color: "bg-[#30202A] text-[#FDA4AF]",
  },
  {
    name: "WordPress Themes",
    description: "Customizable WP themes",
    category: "WordPress Themes",
    icon: Monitor,
    color: "bg-[#1B3046] text-[#93C5FD]",
  },
  {
    name: "Plugins & Extensions",
    description: "Extend your workflow",
    category: "Plugins & Extensions",
    icon: Puzzle,
    color: "bg-[#302039] text-[#D8B4FE]",
  },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B0B12] py-16 sm:py-20 lg:py-24">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* Hero Content */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="mb-5 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#C4B5FD]">
            EXPLORE THE DIGITAL WORLD
          </span>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            The Assets You Need.
            <span className="mt-2 block text-[#A78BFA]">
              All in One Place.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A1A1AA] sm:text-base">
            Discover premium digital resources, creative assets, and
            development tools to bring your next project to life.
          </p>

          {/* Search */}
          <div className="mt-9 w-full">
            <HeroSearch />
          </div>

          {/* Explore CTA */}
          <Link
            href="/explore-product"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
          >
            Start Exploring
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Category Cards */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                href={`/explore-product?category=${encodeURIComponent(category.category)}`}
                className="group rounded-2xl border border-white/[0.08] bg-[#151522] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/50 hover:bg-[#191626]"
              >
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${category.color}`}
                >
                  <Icon size={28} />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-white transition group-hover:text-[#C4B5FD]">
                    {category.name}
                  </h3>

                  <ArrowRight
                    size={18}
                    className="text-[#71717A] transition group-hover:translate-x-1 group-hover:text-[#A78BFA]"
                  />
                </div>

                <p className="mt-2 text-sm text-[#71717A]">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
