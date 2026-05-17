"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import dynamic from "next/dynamic";
import { formatTimeInUserTimeZone } from "../../lib/timezone";

const Map = dynamic(() => import("../../components/Map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl">
      <div className="text-center">
        <div className="text-6xl animate-bounce mb-4">🗺️</div>
        <p className="text-gray-600 font-medium text-lg">Loading map...</p>
      </div>
    </div>
  ),
});

const activities = [
  { value: "hangout", label: "🤝 Hangout", description: "Casual meetup" },
  { value: "drink", label: "☕ Drinks", description: "Coffee or cocktails" },
  { value: "sport", label: "⚽ Sports", description: "Play & exercise" },
  { value: "study", label: "📚 Study", description: "Learn together" },
  { value: "walk", label: "🚶 Explore", description: "Adventure" },
  { value: "meal", label: "🍽️ Eat", description: "Dine together" },
  { value: "other", label: "✨ Other", description: "Surprise me!" },
];

export default function CreateOffer() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("hangout");
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1);
  const [existingOffer, setExistingOffer] = useState<any>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isCheckingOffers, setIsCheckingOffers] = useState(true);

  useEffect(() => {
    const checkUserAndOffers = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = "/login";
        return;
      }

      // Check for existing active offer
      const { data: activeOffers } = await supabase
        .from("offers")
        .select("*")
        .eq("user_id", user.id)
        .gt("end_time", new Date().toISOString())
        .limit(1);

      if (activeOffers && activeOffers.length > 0) {
        setExistingOffer(activeOffers[0]);
        setIsEditMode(true);
        // Pre-fill the form
        setTitle(activeOffers[0].title || "");
        setDescription(activeOffers[0].description || "");
        setType(activeOffers[0].type || "hangout");
        setLat(activeOffers[0].lat);
        setLng(activeOffers[0].lng);
      }

      setIsCheckingOffers(false);
    };
    checkUserAndOffers();
  }, []);

  function useMyLocation() {
    setUseCurrentLocation(true);
    setError("");

    if (!navigator.geolocation) {
      setError("📍 Geolocation is not supported by this browser");
      setUseCurrentLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latitude = pos.coords.latitude;
        const longitude = pos.coords.longitude;
        setLat(latitude);
        setLng(longitude);
        setUseCurrentLocation(false);
        console.log("Location set:", latitude, longitude);
      },
      (err) => {
        let errorMessage = "📍 Could not access location. ";
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMessage += "Please enable location permissions and try again.";
            break;
          case err.POSITION_UNAVAILABLE:
            errorMessage += "Location information is unavailable.";
            break;
          case err.TIMEOUT:
            errorMessage += "Location request timed out. Please try again.";
            break;
          default:
            errorMessage += "An unknown error occurred.";
            break;
        }
        setError(errorMessage);
        setUseCurrentLocation(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  }

  async function createOffer() {
    if (!title.trim()) {
      setError("Please enter what you want to do");
      return;
    }

    if (!lat || !lng) {
      setError("Please select a location on the map");
      return;
    }

    if (durationMinutes <= 0) {
      setError("Duration must be at least 1 minute");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setError("Not logged in");
        setIsLoading(false);
        return;
      }

      const endTime = new Date(Date.now() + durationMinutes * 60 * 1000);

      let upsertError;
      if (existingOffer) {
        // Update existing offer
        const { error } = await supabase
          .from("offers")
          .update({
            title: title.trim(),
            description: description.trim() || null,
            type,
            lat,
            lng,
            end_time: endTime.toISOString(),
          })
          .eq("id", existingOffer.id);
        upsertError = error;
      } else {
        // Insert new offer
        const { error } = await supabase.from("offers").insert({
          user_id: user.id,
          title: title.trim(),
          description: description.trim() || null,
          type,
          lat,
          lng,
          end_time: endTime.toISOString(),
        });
        upsertError = error;
      }

      if (upsertError) {
        setError(`Error: ${upsertError.message}`);
      } else {
        setSuccess(true);
        setTimeout(() => {
          window.location.href = "/";
        }, 2000);
      }
    } catch (err: any) {
      setError(`Error: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100 flex items-center justify-center p-6">
        <div className="bg-white/95 backdrop-blur-xl p-12 rounded-3xl shadow-2xl text-center border border-white/40 max-w-md">
          <div className="text-6xl animate-scale-bounce mb-6">{isEditMode ? "✏️" : "✨"}</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {isEditMode ? "Offer Updated!" : "Offer Posted!"}
          </h2>
          <p className="text-gray-600 font-medium text-lg">People nearby can see it now</p>
        </div>
      </div>
    );
  }

  if (isCheckingOffers) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100 flex items-center justify-center p-6">
        <div className="bg-white/95 backdrop-blur-xl p-12 rounded-3xl shadow-2xl text-center border border-white/40 max-w-md">
          <div className="text-6xl animate-pulse mb-6">⏳</div>
          <h2 className="text-2xl font-bold text-gray-900">Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] px-6 sm:px-8 py-10">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => window.location.href = "/"}
              className="btn-secondary"
            >
              <span className="text-base">←</span>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-black text-gray-900">
                  {isEditMode ? "✏️ Edit Offer" : "✨ Create Offer"}
                </h1>
                {isEditMode && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                    ACTIVE
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 font-medium">Step {step} of {isEditMode ? 2 : 3}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mb-8 justify-center">
          {[1, 2, isEditMode ? null : 3].filter(Boolean).map((s) => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all ${
                s && s <= step
                  ? "gradient-primary w-24"
                  : "bg-gray-200 w-16"
              }`}
            ></div>
          ))}
        </div>

        <div className="bg-white rounded-[32px] shadow-xl border border-slate-200 p-6 md:py-4 px-6">
          {error && (
            <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-6 text-sm font-medium">
              ⚠️ {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-8">
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-6">
                  What do you want to do?
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {activities.map((activity) => (
                    <button
  key={activity.value}
  onClick={() => setType(activity.value)}
  className={`
    activity-card
    ${type===activity.value ? "activity-selected" : ""}
  `}
>
   <p className="font-bold">
      {activity.label}
   </p>

   <p className="text-sm text-slate-500">
      {activity.description}
   </p>
</button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-lg font-bold text-gray-900 mb-4">
                  Give it a catchy title
                </label>
                <input
   type="text"
   className="input-modern"
   placeholder="Coffee at Central Park..."
   value={title}
   onChange={(e)=>setTitle(e.target.value)}
/>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!title.trim() || isLoading}
                className="w-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 hover:from-purple-600 hover:via-blue-600 hover:to-cyan-600 disabled:from-gray-300 disabled:to-gray-300 py-4 px-6 rounded-3xl font-bold text-white transition transform hover:scale-105 active:scale-95 shadow-xl text-base flex items-center justify-center gap-3"
              >
                Next Step →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-6">
                  📍 Where are you?
                </label>

                <button
                  onClick={useMyLocation}
                  disabled={isLoading || useCurrentLocation}
                  className="w-full mb-6 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 disabled:from-gray-300 disabled:to-gray-300 py-4 px-6 rounded-3xl font-bold text-white transition transform hover:scale-105 shadow-xl flex items-center justify-center gap-3"
                >
                  {useCurrentLocation ? (
                    <>
                      <span className="inline-block animate-spin mr-3">⌛</span> Getting your location...
                    </>
                  ) : (
                    "🎯 Use My Current Location"
                  )}
                </button>

                <p className="text-sm text-gray-600 text-center mb-6 font-medium">or tap on the map below</p>

                <div className="border-2 border-gray-200 rounded-3xl overflow-hidden h-[320px] w-full mb-6 bg-gray-50">
                  <Map
                    onSelect={(lat, lng) => {
                      setLat(lat);
                      setLng(lng);
                      setError("");
                    }}
                    selectedLat={lat}
                    selectedLng={lng}
                  />
                </div>

                {lat && lng && (
                  <div className="bg-green-50 border-2 border-green-200 p-4 rounded-2xl text-sm text-green-700 font-medium">
                    ✅ Location selected: {lat.toFixed(3)}°N, {lng.toFixed(3)}°E
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 py-4 px-6 rounded-2xl font-bold transition text-base flex items-center justify-center gap-3"
                  disabled={isLoading}
                >
                  <span className="text-base">←</span>
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!lat || !lng || isLoading}
                  className="flex-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 hover:from-purple-600 hover:via-blue-600 hover:to-cyan-600 disabled:from-gray-300 disabled:to-gray-300 py-4 px-6 rounded-2xl font-bold text-white transition transform hover:scale-105 active:scale-95 shadow-xl text-base flex items-center justify-center gap-3"
                >
                  <span className="text-base">➡️</span>
                  Next Step
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-6">
                  ⏰ How long will you be there?
                </label>
                <div className="flex items-center gap-4 mb-6">
                  <input
                    type="number"
                    min="1"
                    max="1440"
                    className="w-28 border-2 border-gray-200 p-4 rounded-3xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200 text-base font-bold text-center bg-gray-50"
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Math.max(1, parseInt(e.target.value) || 1))}
                    disabled={isLoading}
                  />
                  <span className="font-semibold text-gray-700 text-lg">minutes</span>
                  <span className="text-sm text-gray-600 ml-auto bg-gray-100 px-4 py-2 rounded-xl">
                    Ends: <span className="font-bold">{formatTimeInUserTimeZone(new Date(Date.now() + durationMinutes * 60 * 1000).toISOString())}</span>
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-3 mb-6">
                  {[15, 30, 60, 120].map((mins) => (
                    <button
                      key={mins}
                      onClick={() => setDurationMinutes(mins)}
                      className={`px-4 py-3 rounded-2xl text-sm font-bold transition ${
                        durationMinutes === mins
                          ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                      disabled={isLoading}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-lg font-bold text-gray-900 mb-4">
                  Add a comment (optional)
                </label>
                <textarea
                  className="w-full border-2 border-gray-200 p-6 rounded-3xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200 resize-none transition bg-gray-50"
                  placeholder="e.g., First time? No worries! 😊"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  disabled={isLoading}
                />
              </div>

              <div className="bg-gradient-to-r from-purple-50 via-blue-50 to-cyan-50 border-2 border-blue-200 p-6 rounded-3xl text-sm text-gray-800">
                <p className="font-bold mb-3 text-lg">📋 Your offer preview:</p>
                <div className="space-y-2">
                  <p><strong className="text-lg">{title}</strong></p>
                  <p className="text-gray-600">{activities.find(a => a.value === type)?.label} • {durationMinutes} minutes</p>
                  {description && <p className="text-gray-700 italic">"{description}"</p>}

                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 py-4 px-6 rounded-2xl font-bold transition text-base flex items-center justify-center gap-3"
                  disabled={isLoading}
                >
                  <span className="text-base">←</span>
                  Back
                </button>
                <button
                  onClick={createOffer}
                  disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 hover:from-purple-600 hover:via-blue-600 hover:to-cyan-600 disabled:from-gray-300 disabled:to-gray-300 py-4 px-6 rounded-3xl font-bold text-white transition transform hover:scale-105 active:scale-95 shadow-xl text-base flex items-center justify-center gap-3"
                >
                  {isLoading ? (
                    <>
                      <span className="inline-block animate-spin mr-3">⌛</span> Posting...
                    </>
                  ) : (
                    <>
                      <span className="text-base">🚀</span>
                      Post Offer
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}