// src/app/layout.js
import { Bricolage_Grotesque, Instrument_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";

import Script from 'next/script'; // Import the Script component
import FunLayer from './components/fun/FunLayer';
// import Clarity from '@microsoft/clarity';

// Display face — chunky, slightly wonky grotesque for headings and stickers
const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

// Accent face — italic serif for the little asides ("only to end up...")
const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

// Body face — kept from the previous theme
const spaceGrotesk = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Portfolio | Adit Saxena",
  description: "Converting Complex Workflows Into Intuitive Experiences",
};

export const viewport = {
  themeColor: "#fff6e8",
};

export default function RootLayout({ children }) {
  const clarityProjectId = "q3rubtkacg";

  return (
    <html lang="en" className={`${bricolage.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
        <style>{`
          .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
          }
        `}</style>
      </head>
      <body>
        {children}

        {/* Site-wide animated props: scroll progress, cursor follower, click sparkles */}
        <FunLayer />

        {/* Add the Clarity script using next/script */}
        <Script id="microsoft-clarity-init" strategy="afterInteractive" defer>
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarityProjectId}");
          `}
        </Script>
      </body>
    </html>
  );
}
