"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Check if user is already logged in
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        window.location.href = "/";
      }
    };
    checkUser();
  }, []);

  async function handleLogin() {
    if (!email) {
      setMessage("Please enter an email");
      return;
    }

    setIsLoading(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
      },
    });

    if (error) {
      setMessage(`Error: ${error.message}`);
      setIsLoading(false);
    } else {
      setMessage("✅ Check your email for a login link!");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100 flex items-center justify-center p-4 md:p-6">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-orange-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }}></div>
      </div>

      {/* Card */}
      <div className="relative w-full max-w-sm">
        <div className="bg-white/95 backdrop-blur-2xl p-8 md:p-12 rounded-3xl shadow-2xl border border-white/40">
          {/* Logo & Header */}
          <div className="text-center mb-10 animate-fadeInUp">
            <div className="w-24 h-24 bg-gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg ring-4 ring-blue-100">
              <span className="text-5xl">☀️</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-3">CheerMeUp</h1>
            <p className="text-lg font-semibold text-blue-600 mb-2">Meet & Connect</p>
            <p className="text-gray-600 text-sm">Find people nearby for amazing experiences</p>
          </div>

          {/* Form */}
          <div className="space-y-6 animate-slide-up">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Email Address</label>
              <input
                type="email"
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-gray-50 transition text-base placeholder-gray-400"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                onKeyPress={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full gradient-primary hover:shadow-lg text-white font-bold py-4 rounded-2xl transition transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-lg flex items-center justify-center gap-2 shadow-lg"
            >
              {isLoading ? (
                <>
                  <span className="inline-block animate-spin">⏳</span>
                  Sending Link...
                </>
              ) : (
                <>
                  <span>🚀</span>
                  Continue with Email
                </>
              )}
            </button>

            {message && (
              <div className={`p-4 rounded-2xl text-center font-medium text-sm animate-fadeIn ${
                message.includes("✅") 
                  ? "bg-green-100 text-green-700 border border-green-300" 
                  : "bg-orange-100 text-orange-700 border border-orange-300"
              }`}>
                {message}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-100 text-center text-xs text-gray-500">
            <p>You'll receive a magic link to sign in</p>
            <p className="mt-2">No password needed</p>
          </div>
        </div>

        {/* Decorative Bottom */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>✨ Connect • Hangout • Have Fun ✨</p>
        </div>
      </div>
    </main>
  );
}