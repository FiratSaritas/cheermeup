import "./globals.css";
import Header from "../components/Header";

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
      <body>
        <div className="flex flex-col min-h-screen">
          <Header />

          <main className="flex-1">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}