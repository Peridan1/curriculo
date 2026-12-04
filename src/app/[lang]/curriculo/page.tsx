import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import CurriculumView from "../../../components/CurriculumView";
import Footer from "../../../components/Footer";
import CookieBanner from "../../../components/CookieBanner";

const dictionaries = {
    en: () =>
        import("../../../dictionaries/en.json").then((module) => module.default),
    pt: () =>
        import("../../../dictionaries/pt.json").then((module) => module.default),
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
        title: `${dict.curriculumPage.title} | Daniel Satel Pereira (Peridan)`,
        description: dict.curriculumPage.subtitle,
        alternates: {
            canonical: `/${lang}/curriculo`,
            languages: {
                "pt-BR": "/pt/curriculo",
                "en-US": "/en/curriculo",
            },
        },
        openGraph: {
            title: `${dict.curriculumPage.title} | Daniel Satel Pereira`,
            description: dict.curriculumPage.subtitle,
            type: "profile",
            images: ["/images/og-cover.png"],
        },
    };
}

export default async function CurriculumPage({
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
        <main className="min-h-screen flex flex-col print:min-h-0 print:block">
            <Header dict={{ header: dict.header }} />
            <CurriculumView
                dict={{
                    curriculumPage: dict.curriculumPage,
                    hero: { personalInfo: dict.hero.personalInfo },
                    skills: dict.skills,
                    experience: dict.experience,
                    education: dict.education,
                }}
                lang={lang}
            />
            <Footer dict={{ footer: dict.footer, header: dict.header }} lang={lang} />
            <CookieBanner dict={{ cookieBanner: dict.cookieBanner }} lang={lang} />
        </main>
    );
}
