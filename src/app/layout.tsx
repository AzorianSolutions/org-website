import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import React from "react";
import Providers from "./providers";
import CookieYesLoader from "./cookieyes-loader";
import "./global.scss";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: "Technical Consulting Services - Azorian Solutions",
        template: "%s - Azorian Solutions"
    },
    description: "Azorian Solutions is a solutions consultant that specializes in automation, Internet connectivity, WiFi & surveillance systems, and general technical solutions.",
    keywords: "consulting wireless wisp networking wifi ptp ptmp access point software tower construction fwll fiber microwave mmwave internet surveillance automation"
};

export default function RootLayout({children}: { children: React.ReactNode }) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
        <body>
        <CookieYesLoader/>
        <Providers>
            {children}
        </Providers>
        </body>
        </html>
    );
}