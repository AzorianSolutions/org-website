import type {Metadata} from "next";

const SITE_NAME = "Azorian Solutions";

interface PageMetadataOptions {
    title: string;
    description: string;
    keywords?: string[];
    path: string;
    image?: string;
}

export function createPageMetadata({
    title, description, keywords = [], path, image,
}: PageMetadataOptions): Metadata {
    const canonical = path === "/" ? "/" : `${path.replace(/\/$/, "")}/`;
    const socialImage = image ?? `/social/${path === "/" ? "home" : path.slice(1).replace(/\//g, "-")}.jpg`;
    const fullTitle = `${title} - ${SITE_NAME}`;
    return {
        title,
        description,
        keywords,
        alternates: {canonical},
        openGraph: {
            type: "website",
            locale: "en_US",
            siteName: SITE_NAME,
            title: fullTitle,
            description,
            url: canonical,
            images: [{url: socialImage, width: 1200, height: 630, alt: fullTitle}],
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [socialImage],
        },
    };
}
