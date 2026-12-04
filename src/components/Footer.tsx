import Link from "next/link";
import CopyEmailButton from "./CopyEmailButton";
import {
    TerminalIcon,
    MailIcon,
    WhatsAppIcon,
    GitHubIcon,
    LinkedInIcon,
} from "./icons";

interface FooterProps {
    dict: {
        footer: {
            copyright: string;
            location?: string;
            quickLinks?: string;
            contactMe?: string;
            privacy?: string;
            available?: string;
        };
        header?: {
            home?: string;
            about?: string;
            projects?: string;
            curriculum?: string;
        };
    };
    lang?: string;
}

export default function Footer({ dict, lang = "pt" }: FooterProps) {
    return (
        <footer className="bg-slate-200/80 dark:bg-slate-950/80 py-16 border-t border-slate-300/80 dark:border-cyan-500/15 relative overflow-hidden print:hidden" id="contact">
            {/* Linha de Neon Superior */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-cyan-500/40 to-transparent"></div>

            <div className="max-w-300 mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mb-12">
                    {/* Logo e Apresentação */}
                    <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
                        <div className="flex items-center gap-3">
                            <div className="size-9 bg-linear-to-br from-cyan-400 to-emerald-500 rounded-xl flex items-center justify-center text-slate-950 font-black shadow-md shadow-cyan-500/20">
                                <TerminalIcon className="size-5" />
                            </div>
                            <span className="text-cyan-700 dark:text-cyan-400 text-xl font-black">
                                Peridan<span className="text-slate-950 dark:text-slate-100">.dev</span>
                            </span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-400 text-xs max-w-sm leading-relaxed font-medium">
                            {lang === "pt"
                                ? "Daniel Satel Pereira • Desenvolvedor Full Stack Júnior"
                                : "Daniel Satel Pereira • Junior Full Stack Developer"}
                            <br />
                            {dict.footer.location || (lang === "pt" ? "Umuarama/PR – Brasil" : "Umuarama/PR – Brazil")}
                        </p>
                    </div>

                    {/* Links Rápidos */}
                    <div className="flex flex-col items-center md:items-start gap-3">
                        <h3 className="text-xs font-black uppercase tracking-widest text-cyan-800 dark:text-cyan-400">
                            {dict.footer.quickLinks || (lang === "pt" ? "Links Rápidos" : "Quick Links")}
                        </h3>
                        <nav
                            className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-bold text-slate-700 dark:text-slate-300"
                            aria-label={lang === "pt" ? "Links rápidos do rodapé" : "Footer quick links"}
                        >
                            <Link href={`/${lang}`} className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                                {dict.header?.home || "Início"}
                            </Link>
                            <span>•</span>
                            <Link href={`/${lang}/sobre`} className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                                {dict.header?.about || "Sobre"}
                            </Link>
                            <span>•</span>
                            <Link href={`/${lang}/projetos`} className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                                {dict.header?.projects || "Projetos"}
                            </Link>
                            <span>•</span>
                            <Link href={`/${lang}/curriculo`} className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                                {dict.header?.curriculum || "Currículo"}
                            </Link>
                        </nav>
                    </div>

                    {/* Links de Contato e Redes Sociais */}
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {/* E-mail */}
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-cyan-500/20 shadow-xs">
                            <a
                                className="flex items-center gap-2 text-slate-900 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors text-xs font-bold"
                                href="mailto:danielsatelpereira@gmail.com"
                                title={lang === "pt" ? "Enviar E-mail" : "Send Email"}
                            >
                                <MailIcon className="size-4 text-cyan-700 dark:text-cyan-400" />
                                danielsatelpereira@gmail.com
                            </a>
                            <CopyEmailButton
                                email="danielsatelpereira@gmail.com"
                                lang={lang}
                            />
                        </div>

                        {/* WhatsApp */}
                        <a
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-emerald-500/20 text-slate-900 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:border-emerald-500 transition-all text-xs font-bold shadow-xs hover:shadow-emerald-500/10 group"
                            href="https://wa.me/5541999521315"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="WhatsApp"
                        >
                            <WhatsAppIcon className="size-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                            (041) 9 9952-1315
                        </a>

                        {/* GitHub */}
                        <a
                            className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-cyan-500/20 text-slate-900 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 hover:border-cyan-500 transition-all shadow-xs hover:shadow-cyan-500/10 group"
                            href="https://github.com/Peridan1"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="GitHub"
                        >
                            <GitHubIcon className="size-4.5 text-slate-900 dark:text-white group-hover:scale-110 transition-transform" />
                        </a>

                        {/* LinkedIn */}
                        <a
                            className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-cyan-500/20 text-slate-900 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 hover:border-cyan-500 transition-all shadow-xs hover:shadow-cyan-500/10 group"
                            href="https://www.linkedin.com/in/daniel-satel-pereira/"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="LinkedIn"
                        >
                            <LinkedInIcon className="size-4.5 text-[#0A66C2] group-hover:scale-110 transition-transform" />
                        </a>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-300/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
                    {/* Texto de Copyright e Link dinâmico para Termos/Privacidade */}
                    <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 dark:text-slate-400 font-medium">
                        <p>{dict.footer.copyright}</p>
                        <span>•</span>
                        <Link
                            href={`/${lang}/privacidade`}
                            className="text-cyan-800 dark:text-cyan-400 hover:underline font-bold"
                        >
                            {dict.footer.privacy || "Termos & Privacidade"}
                        </Link>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-cyan-800 dark:text-cyan-400 font-bold">
                        <span className="size-2 rounded-full bg-emerald-500 md:animate-ping"></span>
                        {dict.footer.available || "Disponível para novos projetos e oportunidades"}
                    </div>
                </div>
            </div>
        </footer>
    );
}
