"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import Card from "../../components/Card";
import Button from "../../components/Button";

export default function ProfilePage() {
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      // Try to load existing profile
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (profile) {
        setUsername(profile.username || "");
        setBio(profile.bio || "");
      }
    };

    loadProfile();
  }, []);

  async function saveProfile() {
    if (!username.trim()) {
      setError("Username is required");
      return;
    }

    setLoading(true);
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("Not logged in");
      setLoading(false);
      return;
    }

    const { error: updateError } = await supabase.from("profiles").upsert({
      id: user.id,
      username: username.trim(),
      bio: bio.trim(),
    });

    if (updateError) {
      setError(`Error: ${updateError.message}`);
    } else {
      setSuccess(true);
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    }

    setLoading(false);
  }

  if (success) {
    return (
      <main className="min-h-screen flex justify-center items-center bg-gradient-to-br from-white via-blue-50 to-blue-100 px-4 py-8">
        <Card className="p-12 text-center max-w-sm w-full">
          <p className="text-6xl mb-6 animate-scale-bounce">✅</p>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Profile Saved!</h2>
          <p className="muted text-lg">Redirecting to map...</p>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100">
      <div className="container max-w-2xl mx-auto px-6 sm:px-8 py-8">
        <Card className="p-8 mb-6 text-center">
          <div className="text-5xl mb-4">👤</div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Your Profile</h1>
          <p className="muted">Let others know who you are</p>
        </Card>

        <Card className="p-8">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-[20px] mb-6 text-sm font-semibold flex items-start gap-3">
              <span className="text-lg">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <div className="space-y-6">
            {/* Username Field */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                <span>👋</span> Your Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-[16px] focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white transition text-base placeholder-slate-400"
                placeholder="Sarah ☀️"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* Bio Field */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                <span>✨</span> Bio (optional)
              </label>
              <textarea
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-[16px] focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white transition resize-none text-base placeholder-slate-400"
                placeholder="Love coffee & adventures! ☕🎒"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                disabled={loading}
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-6">
              <Button variant="primary" onClick={saveProfile} className="flex-1 py-3" disabled={loading}>
                {loading ? (<><span className="inline-block animate-spin">⏳</span>Saving...</>) : (<><span>💾</span>Save Profile</>) }
              </Button>

              <Button variant="ghost" onClick={() => (window.location.href = "/")} className="flex-1 py-3" disabled={loading}>Skip for Now</Button>
            </div>
          </div>

          {/* Footer Note */}
          <p className="text-center text-xs muted mt-8 leading-relaxed">💡 You can always update this later from the map screen</p>
        </Card>
      </div>
    </main>
  );
}