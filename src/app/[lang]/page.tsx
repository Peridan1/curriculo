import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import HomeHero from "../../components/HomeHero";
import BentoGrid from "../../components/BentoGrid";
import Projects from "../../components/Projects";
import Footer from "../../components/Footer";
import CookieBanner from "../../components/CookieBanner";

const dictionaries = {
    en: () =>
        import("../../dictionaries/en.json").then((module) => module.default),
    pt: () =>
        import("../../dictionaries/pt.json").then((module) => module.default),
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
        title: dict.seo.title,
        description: dict.seo.description,
        keywords: dict.seo.keywords,
        alternates: {
            canonical: `/${lang}`,
            languages: {
                "pt-BR": "/pt",
                "en-US": "/en",
            },
        },
        openGraph: {
            title: dict.seo.title,
            description: dict.seo.description,
            type: "website",
            images: [
                {
                    url: "/images/og-cover.png",
                    width: 1200,
                    height: 630,
                    alt: dict.seo.title,
                },
            ],
        },
    };
}

export default async function Home({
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

    const personJsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Daniel Satel Pereira",
        alternateName: "Peridan",
        url: "https://www.peridev.com.br",
        jobTitle: lang === "pt" ? "Desenvolvedor Full Stack" : "Full Stack Developer",
        sameAs: [
            "https://github.com/Peridan1",
            "https://www.linkedin.com/in/daniel-satel-pereira/",
        ],
    };

    return (
        <div className="min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
                }}
            />
            <Header dict={{ header: dict.header }} />
            <main className="grow">
                <HomeHero dict={{ homePage: dict.homePage, hero: dict.hero }} lang={lang} />
                <Projects dict={{ projectsSection: dict.projectsSection, projectsData: dict.projectsData }} lang={lang} />
                <BentoGrid dict={{ homePage: { bento: dict.homePage.bento } }} lang={lang} />
            </main>
            <Footer dict={{ footer: dict.footer, header: dict.header }} lang={lang} />
            <CookieBanner dict={{ cookieBanner: dict.cookieBanner }} lang={lang} />
        </div>
    );
}
