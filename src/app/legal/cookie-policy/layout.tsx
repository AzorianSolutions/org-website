import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Cookie Policy",
    description: "Read the Azorian Solutions cookie policy for information about cookies and related technologies used on our website.",
    keywords: [
        "Azorian Solutions cookie policy",
        "website cookies",
        "cookie preferences",
    ],
    path: "/legal/cookie-policy",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
