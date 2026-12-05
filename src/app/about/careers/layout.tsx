import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Careers",
    description: "Explore career information at Azorian Solutions and learn about our technical consulting business.",
    keywords: [
        "Azorian Solutions careers",
        "technology consulting careers",
    ],
    path: "/about/careers",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
