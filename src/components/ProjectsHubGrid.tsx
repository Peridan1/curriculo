"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { ArrowRightIcon, ShieldIcon, CodeIcon } from "./icons";

export interface HubProjectItem {
    featured: boolean;
    title: string;
    shortDescription: string;
    tags: string[];
    image: string;
    period?: string;
    liveUrl?: string | null;
    repoUrl?: string | null;
    isInternal?: boolean;
    inDevelopment?: boolean;
}

interface ProjectsHubGridProps {
    lang: string;
    projects: Array<[string, HubProjectItem]>;
    exploreLabel: string;
    statusLabels: {
        live: string;
        internal: string;
        inDevelopment: string;
    };
}

type FilterKey = "all" | "web" | "php" | "python" | "mobile";

/**
 * Grade interativa do Hub de Projetos com filtros por stack/ecossistema.
 */
export default function ProjectsHubGrid({
    lang,
    projects,
    exploreLabel,
    statusLabels,
}: ProjectsHubGridProps) {
    const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

    const filters: Array<{ key: FilterKey; label: string }> = [
        { key: "all", label: lang === "pt" ? "Todos" : "All" },
        { key: "web", label: "Next.js / React" },
        { key: "php", label: "PHP / Laravel" },
        { key: "python", label: lang === "pt" ? "Python / Dados" : "Python / Data" },
        { key: "mobile", label: "Mobile / Java" },
    ];

    const filteredProjects = useMemo(() => {
        if (activeFilter === "all") return projects;

        return projects.filter(([, project]) => {
            const joined = project.tags.join(" ").toLowerCase();
            if (activeFilter === "web") {
                return (
                    joined.includes("react") ||
                    joined.includes("next") ||
                    joined.includes("typescript") ||
                    joined.includes("html") ||
                    joined.includes("tailwind")
                );
            }
            if (activeFilter === "php") {
                return joined.includes("php") || joined.includes("laravel");
            }
            if (activeFilter === "python") {
                return joined.includes("python") || joined.includes("redis");
            }
            if (activeFilter === "mobile") {
                return (
                    joined.includes("react native") ||
                    joined.includes("spring") ||
                    joined.includes("java")
                );
            }
            return true;
        });
    }, [activeFilter, projects]);

    return (
        <>
            {/* Barra de Filtros por Tecnologia */}
            <div
                className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
                role="group"
                aria-label={lang === "pt" ? "Filtrar projetos por tecnologia" : "Filter projects by technology"}
            >
                {filters.map((filter) => {
                    const isActive = activeFilter === filter.key;
                    return (
                        <button
                            key={filter.key}
                            type="button"
                            onClick={() => setActiveFilter(filter.key)}
                            aria-pressed={isActive}
                            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                                isActive
                                    ? "bg-cyan-600 text-white dark:bg-cyan-400 dark:text-slate-950 border-cyan-600 dark:border-cyan-400 shadow-md shadow-cyan-500/20"
                                    : "bg-white dark:bg-slate-900/80 text-slate-800 dark:text-slate-300 border-slate-300 dark:border-cyan-500/20 hover:border-cyan-500"
                            }`}
                        >
                            {filter.label}
                        </button>
                    );
                })}
            </div>

            {/* Grade com os Projetos Filtrados */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map(([slug, project], index) => (
                    <div
                        key={slug}
                        className="group bg-white dark:bg-slate-900/85 rounded-3xl overflow-hidden border border-slate-200 dark:border-cyan-500/15 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all flex flex-col md:backdrop-blur-xl shadow-sm"
                    >
                        <div className="aspect-video overflow-hidden relative bg-slate-200 dark:bg-slate-800">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                priority={index < 2}
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-slate-950/20 dark:bg-slate-950/40 group-hover:bg-transparent transition-all duration-500"></div>

                            {/* Badges de Status */}
                            <div className="absolute top-4 right-4 z-10 flex gap-2">
                                {project.liveUrl && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600/90 text-white text-[11px] font-extrabold shadow-md">
                                        <span className="size-2 rounded-full bg-white md:animate-ping inline-block" />
                                        {statusLabels.live}
                                    </span>
                                )}
                                {project.isInternal && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/95 text-slate-950 text-[11px] font-extrabold shadow-md">
                                        <ShieldIcon className="size-3 text-slate-950" />
                                        {statusLabels.internal}
                                    </span>
                                )}
                                {project.inDevelopment && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-600/90 text-white text-[11px] font-extrabold shadow-md">
                                        <CodeIcon className="size-3 text-white" />
                                        {statusLabels.inDevelopment}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="p-6 lg:p-8 flex flex-col grow justify-between">
                            <div>
                                <h2 className="text-2xl font-black mb-3 text-slate-950 dark:text-slate-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                                    {project.title}
                                </h2>
                                <p className="text-slate-800 dark:text-slate-300 text-sm mb-6 leading-relaxed font-normal">
                                    {project.shortDescription}
                                </p>
                            </div>

                            <div>
                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {project.tags.slice(0, 4).map((tag, tagIndex) => (
                                        <span
                                            key={tagIndex}
                                            className="text-[11px] font-bold px-2.5 py-1 bg-cyan-100/80 dark:bg-cyan-500/10 text-cyan-950 dark:text-cyan-300 rounded-lg border border-cyan-300 dark:border-cyan-500/20"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <Link
                                    className="inline-flex items-center gap-2 text-cyan-800 dark:text-cyan-400 font-bold hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors text-sm mt-auto"
                                    href={`/${lang}/projetos/${slug}`}
                                >
                                    {exploreLabel}
                                    <ArrowRightIcon className="size-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
