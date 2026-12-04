import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import CookieBanner from "../../../components/CookieBanner";
import ProjectsHubGrid, {
    type HubProjectItem,
} from "../../../components/ProjectsHubGrid";

const dictionaries = {
    en: () =>
        import("../../../dictionaries/en.json").then(
            (module) => module.default,
        ),
    pt: () =>
        import("../../../dictionaries/pt.json").then(
            (module) => module.default,
        ),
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
        title: dict.projectsSection.hubTitle,
        description: dict.projectsSection.hubSubtitle,
        alternates: {
            canonical: `/${lang}/projetos`,
            languages: {
                "pt-BR": "/pt/projetos",
                "en-US": "/en/projetos",
            },
        },
        openGraph: {
            title: `${dict.projectsSection.hubTitle} | Daniel Satel Pereira`,
            description: dict.projectsSection.hubSubtitle,
            type: "website",
            images: ["/images/og-cover.png"],
        },
    };
}

export default async function ProjectsHub({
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
    const projectsMap = dict.projectsData as Record<string, HubProjectItem>;
    const statusLabels = dict.projectsSection?.status || {
        live: lang === "pt" ? "No Ar" : "Live",
        internal: lang === "pt" ? "Corporativo" : "Enterprise",
        inDevelopment: lang === "pt" ? "Em Evolução" : "In Progress",
    };

    return (
        <main className="min-h-screen flex flex-col">
            <Header dict={{ header: dict.header }} />

            <section className="grow pt-32 pb-24 px-6 max-w-300 mx-auto w-full">
                <div className="flex flex-col items-center text-center mb-12">
                    <span className="text-xs font-black uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
                        {lang === "pt" ? "Galeria de Sistemas" : "Systems Gallery"}
                    </span>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 bg-linear-to-r from-cyan-600 via-teal-600 to-emerald-600 dark:from-cyan-400 dark:via-teal-300 dark:to-emerald-400 bg-clip-text text-transparent">
                        {dict.projectsSection.hubTitle}
                    </h1>
                    <p className="text-slate-700 dark:text-slate-300 max-w-2xl text-base sm:text-lg mb-6 font-medium">
                        {dict.projectsSection.hubSubtitle}
                    </p>
                    <div className="w-24 h-1 bg-linear-to-r from-cyan-500 to-emerald-400 rounded-full"></div>
                </div>

                <ProjectsHubGrid
                    lang={lang}
                    projects={Object.entries(projectsMap)}
                    exploreLabel={dict.projectsSection.explore}
                    statusLabels={statusLabels}
                />
            </section>

            <Footer dict={{ footer: dict.footer, header: dict.header }} lang={lang} />
            <CookieBanner dict={{ cookieBanner: dict.cookieBanner }} lang={lang} />
        </main>
    );
}
