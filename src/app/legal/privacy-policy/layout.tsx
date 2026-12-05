import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Privacy Policy",
    description: "Read the Azorian Solutions privacy policy for information about privacy and the handling of personal information.",
    keywords: [
        "Azorian Solutions privacy policy",
        "personal information",
        "privacy",
    ],
    path: "/legal/privacy-policy",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
