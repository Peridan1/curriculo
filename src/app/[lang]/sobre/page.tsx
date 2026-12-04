import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import CookieBanner from "../../../components/CookieBanner";
import AboutView from "../../../components/AboutView";

const dictionaries = {
    en: () => import("../../../dictionaries/en.json").then((module) => module.default),
    pt: () => import("../../../dictionaries/pt.json").then((module) => module.default),
};

export function generateStaticParams() {
    return [{ lang: "pt" }, { lang: "en" }];
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const resolvedParams = await params;
    const { lang } = resolvedParams;

    if (lang !== "pt" && lang !== "en") {
        notFound();
    }

    const dict = await dictionaries[lang]();

    return {
        title: `${dict.aboutPage.title} | Daniel Satel Pereira`,
        description: dict.aboutPage.subtitle,
        alternates: {
            canonical: `/${lang}/sobre`,
            languages: {
                "pt-BR": "/pt/sobre",
                "en-US": "/en/sobre",
            },
        },
        openGraph: {
            title: `${dict.aboutPage.title} | Daniel Satel Pereira`,
            description: dict.aboutPage.subtitle,
            type: "website",
            images: ["/images/og-cover.png"],
        },
    };
}

export default async function SobrePage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const resolvedParams = await params;
    const { lang } = resolvedParams;

    if (lang !== "pt" && lang !== "en") {
        notFound();
    }

    const dict = await dictionaries[lang]();

    return (
        <main className="min-h-screen flex flex-col">
            <Header dict={{ header: dict.header }} />
            <AboutView lang={lang} dict={{ aboutPage: dict.aboutPage, projectsData: dict.projectsData }} />
            <Footer dict={{ footer: dict.footer, header: dict.header }} lang={lang} />
            <CookieBanner dict={{ cookieBanner: dict.cookieBanner }} lang={lang} />
        </main>
    );
}
