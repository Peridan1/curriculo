"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

interface ProjectGalleryProps {
    images: string[];
    projectTitle: string;
    lang: string;
}

/**
 * Galeria de telas do projeto com modal Lightbox acessível (suporte a Esc e setas).
 */
export default function ProjectGallery({
    images,
    projectTitle,
    lang,
}: ProjectGalleryProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const closeModal = useCallback(() => setActiveIndex(null), []);

    const showPrev = useCallback(() => {
        setActiveIndex((prev) =>
            prev === null ? null : (prev - 1 + images.length) % images.length,
        );
    }, [images.length]);

    const showNext = useCallback(() => {
        setActiveIndex((prev) =>
            prev === null ? null : (prev + 1) % images.length,
        );
    }, [images.length]);

    useEffect(() => {
        if (activeIndex === null) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeModal();
            if (e.key === "ArrowLeft") showPrev();
            if (e.key === "ArrowRight") showNext();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeIndex, closeModal, showPrev, showNext]);

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {images.map((img, gIdx) => (
                    <button
                        key={gIdx}
                        type="button"
                        onClick={() => setActiveIndex(gIdx)}
                        aria-label={
                            lang === "pt"
                                ? `Ampliar captura ${gIdx + 2} de ${projectTitle}`
                                : `Enlarge screenshot ${gIdx + 2} of ${projectTitle}`
                        }
                        className="group relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-cyan-500/20 shadow-lg bg-slate-100 dark:bg-slate-900 cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                        <Image
                            src={img}
                            alt={`${projectTitle} - ${gIdx + 2}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="print:hidden absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/75 text-white text-[11px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                            {lang === "pt" ? "Ampliar" : "Zoom"}
                        </span>
                    </button>
                ))}
            </div>

            {activeIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={
                        lang === "pt"
                            ? `Visualização ampliada de ${projectTitle}`
                            : `Enlarged view of ${projectTitle}`
                    }
                    className="print:hidden fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4 sm:p-8"
                    onClick={closeModal}
                >
                    <div
                        className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-cyan-500/30 bg-slate-900 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={images[activeIndex]}
                            alt={`${projectTitle} - ${activeIndex + 2}`}
                            fill
                            sizes="100vw"
                            className="object-contain"
                            priority
                        />

                        <button
                            type="button"
                            onClick={closeModal}
                            aria-label={lang === "pt" ? "Fechar visualização" : "Close preview"}
                            className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white text-xs font-bold border border-white/20 cursor-pointer"
                        >
                            {lang === "pt" ? "Fechar (Esc)" : "Close (Esc)"}
                        </button>

                        {images.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={showPrev}
                                    aria-label={lang === "pt" ? "Imagem anterior" : "Previous image"}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-slate-950/80 hover:bg-cyan-600 text-white flex items-center justify-center border border-white/20 cursor-pointer transition-colors"
                                >
                                    <ArrowLeftIcon className="size-5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={showNext}
                                    aria-label={lang === "pt" ? "Próxima imagem" : "Next image"}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-slate-950/80 hover:bg-cyan-600 text-white flex items-center justify-center border border-white/20 cursor-pointer transition-colors"
                                >
                                    <ArrowRightIcon className="size-5" />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
