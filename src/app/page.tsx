"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { supabase } from "../lib/supabase";
import { formatTimeInUserTimeZone } from "../lib/timezone";
import Card from "../components/Card";
import Button from "../components/Button";

const MapView = dynamic(() => import("../components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="ui-card overflow-hidden h-[500px]">
      <div className="text-center">
        <div className="text-6xl animate-pulse mb-4">🗺️</div>
        <p className="muted font-medium text-lg">Loading your world...</p>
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
      <div className="min-h-screen flex items-center justify-center">
        <Card className="text-center">
          <div style={{fontSize:48}} className="mb-4">☀️</div>
          <h2 className="mb-2">Welcome to CheerMeUp</h2>
          <p className="muted">Finding your adventure…</p>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="container space-y-6">

  {/* Map Card */}
  <div className="map-card ui-card">
    <div style={{height:'100%'}}>
      <MapView offers={offers} />
    </div>
  </div>

  {/* Offer Card */}
  <div className="offer-card">
    <div className="offer-header">
      <div>
        <h2>Active Offer</h2>
        <p className="muted">Meet someone nearby</p>
      </div>
      <div className="pill">LIVE</div>
    </div>

    {offers.length === 0 ? (
      <div className="empty-state">
        <div style={{fontSize:34}}>😴</div>
        <h3 className="mt-3">No active offer yet</h3>
        <p className="muted mb-4">Create your first offer to meet people nearby.</p>
        <Button variant="primary" onClick={() => window.location.href = "/create"}>Create Offer</Button>
      </div>
    ) : (
      <div className="space-y-4">
        {offers.map((offer) => (
          <Card key={offer.id} className="">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="pill">{offer.type}</span>
                  <span className="muted">{formatTimeInUserTimeZone(offer.end_time)}</span>
                </div>
              </div>
            </div>
            {offer.description && <p className="muted">{offer.description}</p>}
            <div className="mt-4">
              <Button variant="primary" onClick={() => window.location.href = "/create"}>Edit Offer</Button>
            </div>
          </Card>
        ))}
      </div>
    )}
  </div>
</div>
      
    </div>
  );
}