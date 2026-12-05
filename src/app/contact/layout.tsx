import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Contact Us",
    description: "Contact Azorian Solutions to discuss your technology needs, technical challenges, or upcoming projects and explore how we can help.",
    keywords: [
        "contact Azorian Solutions",
        "technical consultation",
        "technology consulting inquiries",
    ],
    path: "/contact",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
