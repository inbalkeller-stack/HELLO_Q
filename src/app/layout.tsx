import type { Metadata } from "next";
import "@fontsource/brygada-1918/400.css";
import "@fontsource/brygada-1918/500.css";
import "@fontsource/brygada-1918/500-italic.css";
import "@fontsource/brygada-1918/600.css";
import "@fontsource/brygada-1918/700.css";
import "@fontsource/roboto/400.css";
import "@fontsource/doto/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Q — the future of the orchestras",
  description: "Q is the future of the orchestras.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript runs, so animated elements start hidden (see globals.css, RevealOnView) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('q-js')",
          }}
        />
      </head>
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
