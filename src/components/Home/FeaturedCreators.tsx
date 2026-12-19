
"use client";

import { useEffect, useState } from "react";
import {
  getFeaturedCreators,
  type FeaturedCreator,
} from "@/services/product.service";
import FeaturedCreatorCard from "./FeaturedCreatorCard";

const FeaturedCreators = () => {
  const [creators, setCreators] = useState<FeaturedCreator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreators = async () => {
      try {
        const data = await getFeaturedCreators();
        setCreators(data);
      } catch (error) {
        console.error("Failed to load featured creators:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCreators();
  }, []);

  if (loading) {
    return (
      <section className="bg-[#0B0B12] py-16">
        <div className="mx-auto max-w-7xl px-5">
          <p className="text-center text-[#A1A1AA]">
            Loading featured creators...
          </p>
        </div>
      </section>
    );
  }

  if (creators.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#0B0B12] py-16">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#A78BFA]">
              Meet Our Creators
            </p>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Featured Creators
            </h2>

            <p className="mt-2 max-w-xl text-sm text-[#A1A1AA] sm:text-base">
              Discover talented creators sharing quality digital products.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {creators.map((creator) => (
            <FeaturedCreatorCard
              key={creator._id}
              creator={creator}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCreators;
