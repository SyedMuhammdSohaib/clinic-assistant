import type { Metadata, Viewport } from "next";
import { SideNav } from "@/components/SideNav";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Every page shows live clinic data, so nothing is pre-rendered at build time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Clinic dashboard",
  description: "Child neurology clinic: seizures, medicines and pre-visit summaries",
};

export const viewport: Viewport = { colorScheme: "light dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // THEME_SCRIPT sets data-theme on <html> before the first paint; suppressHydrationWarning is
  // only for that attribute, which the server cannot know.
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <div className="shell">
          <SideNav />
          <main className="content">{children}</main>
        </div>
      </body>
    </html>
  );
}
