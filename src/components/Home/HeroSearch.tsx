"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const HeroSearch = () => {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!search.trim()) return;

    router.push(`/explore-product?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="mx-auto flex w-full max-w-2xl items-center gap-2 rounded-xl border border-white/10 bg-[#151522] p-2 shadow-lg transition focus-within:border-[#8B5CF6]"
    >
      <Search size={21} className="ml-2 shrink-0 text-[#A78BFA]" />

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search templates, graphics, UI kits, code..."
        className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-[#71717A]"
      />

      <button
        type="submit"
        className="rounded-lg bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
      >
        Search
      </button>
    </form>
  );
};

export default HeroSearch;