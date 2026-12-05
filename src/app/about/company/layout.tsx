import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "About Our Company",
    description: "Learn about Azorian Solutions, our technical consulting background, and our commitment to practical, reliable, and cost-effective technology solutions.",
    keywords: [
        "Azorian Solutions",
        "company background",
        "technical consulting",
        "consulting approach",
    ],
    path: "/about/company",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
