import "./globals.css";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "CheerMeUp - Meet People & Have Fun",
  description: "Discover and connect with people nearby. Find events, activities, and new friends in your area.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50">
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              {/* Logo */}
<Link href="/" className="flex items-center gap-3 group">

  <Image
    src="/text.png"
    alt="CheerMeUp"
    width={170}
    height={45}
    className="hidden sm:block"
  />
</Link>

              {/* Navigation Links */}
              <div className="hidden md:flex items-center gap-8">
                <Link
                  href="/"
                  className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
                >
                  Explore
                </Link>
                <Link
                  href="/create"
                  className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
                >
                  Create Event
                </Link>
                <Link
                  href="/profile"
                  className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
                >
                  Profile
                </Link>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                {/* Mobile menu button */}
                <button className="md:hidden p-2 text-slate-600 hover:text-indigo-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </nav>
          </header>

          {/* Main Content */}
          <main className="flex-1">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}