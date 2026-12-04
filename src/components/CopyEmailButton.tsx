"use client";

import { useState } from "react";

interface CopyEmailButtonProps {
    email: string;
    lang: string;
    className?: string;
}

/**
 * Botão discreto para copiar o endereço de e-mail para a área de transferência
 * com feedback visual acessível e oculto na impressão.
 */
export default function CopyEmailButton({
    email,
    lang,
    className = "",
}: CopyEmailButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback silencioso caso o navegador bloqueie clipboard fora de HTTPS
        }
    };

    const label = copied
        ? lang === "pt"
            ? "Copiado!"
            : "Copied!"
        : lang === "pt"
          ? "Copiar"
          : "Copy";

    return (
        <button
            type="button"
            onClick={handleCopy}
            aria-label={
                lang === "pt"
                    ? `Copiar e-mail ${email}`
                    : `Copy email ${email}`
            }
            className={`print:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                copied
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                    : "bg-slate-100 dark:bg-slate-800/80 border-slate-300 dark:border-cyan-500/25 text-slate-700 dark:text-cyan-300 hover:border-cyan-500"
            } ${className}`}
        >
            {label}
        </button>
    );
}
