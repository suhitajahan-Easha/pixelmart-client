
import Image from "next/image";
import Link from "next/link";
import type { FeaturedCreator } from "@/services/product.service";

interface FeaturedCreatorCardProps {
  creator: FeaturedCreator;
}

const FeaturedCreatorCard = ({ creator }: FeaturedCreatorCardProps) => {
  return (
    <div className="group rounded-2xl border border-white/[0.08] bg-[#151522] p-5 transition hover:border-[#8B5CF6]/40">
      <div className="mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-[#8B5CF6]/30 bg-[#2D1B69]">
        {creator.image ? (
          <Image
            src={creator.image}
            alt={creator.name}
            width={96}
            height={96}
            className="h-full w-full rounded-full object-contain"
            unoptimized
          />
        ) : (
          <span className="text-3xl font-semibold text-[#C4B5FD]">
            {creator.name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <h3 className="truncate text-lg font-semibold text-white">
        {creator.name}
      </h3>

      <div className="mt-3 rounded-xl bg-[#2D1B69]/40 px-3 py-2">
        <p className="text-sm text-[#A1A1AA]">Published Products</p>
        <p className="text-2xl font-bold text-[#C4B5FD]">
          {creator.totalProducts}
        </p>
      </div>

      <Link
        href={`/seller/${creator._id}`}
        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#A78BFA] transition hover:text-white"
      >
        View Profile
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
};

export default FeaturedCreatorCard;
