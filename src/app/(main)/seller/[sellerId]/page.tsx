
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
  getPublicSellerProfile,
  PublicSellerProfile,
} from "@/services/user.service";
import ProductCard from "../../explore-product/ProductCard";

export default function SellerProfilePage() {
  const params = useParams();
  const sellerId = params.sellerId as string;

  const [profile, setProfile] = useState<PublicSellerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getPublicSellerProfile(sellerId);
        setProfile(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load seller profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [sellerId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center text-gray-400">
        Loading seller profile...
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center text-red-400">
        {error || "Seller not found"}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0B12] px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <section className="mb-10 rounded-2xl border border-white/10 bg-[#151522] p-6 sm:p-8">
          <p className="mb-2 text-sm text-purple-400">Seller Profile</p>

          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            {profile.seller.name}
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            {profile.totalProducts} approved products
          </p>
        </section>

        <section>
          <h2 className="mb-6 text-xl font-semibold text-white">
            Products by {profile.seller.name}
          </h2>

          {profile.products.length === 0 ? (
            <p className="rounded-xl border border-white/10 bg-[#151522] p-8 text-center text-gray-400">
              This seller hasn't published any products yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {profile.products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
