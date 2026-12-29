// src/app/layout.js
import { Geist, Geist_Mono, Plus_Jakarta_Sans, Space_Grotesk, Archivo } from "next/font/google"; // Corrected import name
import "./globals.css";

import Script from 'next/script'; // Import the Script component
// import Clarity from '@microsoft/clarity';

const geistSans = Geist({

  variable: "--font-geist-sans",

  subsets: ["latin"],

});



const geistMono = Geist_Mono({

  variable: "--font-geist-mono",

  subsets: ["latin"],

});





// Space Grotesk, Plus Jakarta Sans and Archivo are served from this site by
// next/font, so the first paint no longer waits on stylesheets from Google
// Fonts.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Archivo is only used by the TReDS case study, so it isn't preloaded on
// every page; the browser fetches it when that page uses it.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  preload: false,
});

export const metadata = {
  title: "Portfolio | Adit Saxena",
  description: "Converting Complex Workflows Into Intuitive Experiences",
};

export default function RootLayout({ children }) {
  const clarityProjectId = "q3rubtkacg";

  return (
    <html lang="en">
      <head>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${plusJakartaSans.variable} ${archivo.variable}`}>
        {children}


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