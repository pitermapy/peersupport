import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peer Support | Wsparcie od uczniów dla uczniów",
  description:
    "Spokojna przestrzeń ucznia: dziennik emocji, ćwiczenia oddechowe, autodiagnoza, zwierzak-towarzysz i grafik dyżurów zespołu Peer Support.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#eef3ee",
};

const themeScript = `(function(){try{var raw=localStorage.getItem("peer-support-app:v1");var id=raw?(JSON.parse(raw)||{}).theme:null;if(id&&["sage","sand","blue","navy"].indexOf(id)>-1){document.documentElement.setAttribute("data-theme",id);}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl" data-theme="sage" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
