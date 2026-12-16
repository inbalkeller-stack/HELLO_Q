import type { Metadata } from "next";
import "@fontsource/brygada-1918/400.css";
import "@fontsource/brygada-1918/500.css";
import "@fontsource/brygada-1918/500-italic.css";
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
        {/* Opening animations wait until images and fonts have loaded (see globals.css, .q-js) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('q-js');addEventListener('load',function(){document.fonts.ready.then(function(){document.documentElement.classList.add('q-ready')})});setTimeout(function(){document.documentElement.classList.add('q-ready')},4000);",
          }}
        />
      </head>
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
