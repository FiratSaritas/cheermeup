"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { supabase } from "../lib/supabase";
import { calculateRemainingMinutes, formatTimeInUserTimeZone } from "../lib/timezone";

const MapView = dynamic(() => import("../components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="card overflow-hidden h-[500px] rounded-[32px]">
      <div className="text-center">
        <div className="text-6xl animate-pulse mb-4">🗺️</div>
        <p className="text-gray-600 font-medium text-lg">Loading your world...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const [offers, setOffers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkUserAndFetchOffers();
    const interval = setInterval(fetchOffers, 10000);
    return () => clearInterval(interval);
  }, []);

  async function checkUserAndFetchOffers() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      window.location.href = "/login";
      return;
    }
    setUser(user);
    fetchOffers();
  }

  async function fetchOffers() {
    try {
      const { data, error } = await supabase
        .from("offers")
        .select("*")
        .gt("end_time", new Date().toISOString())
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching offers:", error);
      } else if (data) {
        setOffers(data);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100 flex items-center justify-center p-6">
        <div className="text-center bg-white/95 backdrop-blur-xl p-12 rounded-[32px] shadow-2xl border border-white/40">
          <div className="text-6xl animate-pulse mb-6">☀️</div>
          <h1 className="text-3xl font-black text-gray-900 mb-2">CheerMeUp</h1>
          <p className="text-gray-600 font-medium text-lg">Finding your adventure...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100">
      {/* Header */}
      <div className="bg-white rounded-[32px] shadow-xl overflow-hidden border border-slate-200 m-4 md:m-6">
        <div className="px-6 sm:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            
  <img
    src="/text.png"
    alt="Logo"
    className="w-12 h-12 object-contain"
  />
          </div>

          <div className="flex items-center gap-3">

  {/* Profile Button */}
  <button
  onClick={() => window.location.href="/profile"}
  className="btn-secondary"
>
   👤
</button>

  {/* Logout Button */}
  <button
  onClick={handleLogout}
  className="btn-secondary"
>
   🚪
   <span>Logout</span>
</button>

</div>
        </div>
      </div>

      {/* Main Content */}
      {/* Main Content */}
<div className="max-w-5xl mx-auto px-6 sm:px-8 py-6 space-y-6">

  {/* Map Card */}
  <div className="bg-white rounded-[32px] shadow-xl overflow-hidden border border-slate-200">
    <div className="h-[420px]">
      <MapView offers={offers} />
    </div>
  </div>

  {/* Offer Card */}
  <div className="bg-white rounded-[32px] shadow-xl border border-slate-200 p-6">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Active Offer
        </h2>

        <p className="text-slate-500 text-sm">
          Meet someone nearby
        </p>
      </div>

      <div className="px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold">
        LIVE
      </div>
    </div>

    {offers.length === 0 ? (
      <div className="text-center py-12">
        <p className="text-slate-500 mb-6">
          No active offer yet
        </p>

        <button
          onClick={() => window.location.href = "/create"}
          className="btn-modern"
        >
          Create Offer
        </button>
      </div>
    ) : (
      <div className="space-y-4">
        {offers.map((offer) => {
          const timeLeft = calculateRemainingMinutes(offer.end_time);

          return (
            <div
              key={offer.id}
              className="bg-slate-50 border border-slate-200 rounded-[28px] p-5"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {offer.title}
                  </h3>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-sm font-medium capitalize">
                      {offer.type}
                    </span>

                    <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium">
                      {formatTimeInUserTimeZone(offer.end_time)}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-sm">
                      {timeLeft > 0 ? `${timeLeft} min left` : 'Expired'}
                    </span>
                  </div>
                </div>
              </div>

              {offer.description && (
                <p className="text-slate-600 leading-relaxed mb-5">
                  {offer.description}
                </p>
              )}

              <button
                onClick={() => window.location.href = "/create"}
                className="btn-modern w-full"
              >
                Edit Offer
              </button>
            </div>
          );
        })}
      </div>
    )}
  </div>
</div>
      
    </div>
  );
}