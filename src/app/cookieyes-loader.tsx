"use client";

import dynamic from "next/dynamic";

const CookieYesRoot = dynamic(
    () => import("@/components/consent-manager").then(
        (mod) => mod.CookieYesRoot
    ),
    {
        ssr: false,
        loading: () => null
    }
);

export default function CookieYesLoader() {
    return <CookieYesRoot/>;
}