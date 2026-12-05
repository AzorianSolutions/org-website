import type {MetadataRoute} from "next";

const BASE_URL = "https://azorian.solutions";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const paths = [
        "/",
        "/services",
        "/services/wifi-solutions",
        "/services/internet-connectivity",
        "/services/surveillance-systems",
        "/services/automation-solutions",
        "/services/technical-consulting",
        "/about/company",
        "/about/careers",
        "/contact",
        "/legal/privacy-policy",
        "/legal/cookie-policy",
    ];

    return paths.map((path) => ({
        url: new URL(path === "/" ? path : `${path}/`, BASE_URL).href,
        changeFrequency: 'monthly',
        priority: 0.8,
    }));
}