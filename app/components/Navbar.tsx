"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LANGS, useLanguage, type Lang } from "../i18n/LanguageProvider";
import { en } from "../i18n/en";
import { si } from "../i18n/si";
import { ta } from "../i18n/ta";
import { Icon } from "./Icon";

const LANG_LABELS: Record<Lang, { short: string; name: string }> = {
  en: { short: en.meta.short, name: en.meta.langName },
  si: { short: si.meta.short, name: si.meta.langName },
  ta: { short: ta.meta.short, name: ta.meta.langName },
};

export function selectRole(role: "buyer" | "seller" | "agent") {
  window.dispatchEvent(new CustomEvent("zogo-role", { detail: role }));
  document.getElementById("roles")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function LanguageSwitch({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="radiogroup"
      aria-label={t.nav.language}
      className={`flex items-center rounded-full border border-line bg-white/80 p-1 ${compact ? "" : "shadow-sm"}`}
    >
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            role="radio"
            aria-checked={active}
            lang={code}
            title={LANG_LABELS[code].name}
            onClick={() => setLang(code)}
            className={`min-w-11 rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-300 ${
              active ? "bg-ink text-white shadow-md" : "text-ink-soft hover:bg-cyan-soft hover:text-ink"
            }`}
          >
            <span aria-hidden="true">{LANG_LABELS[code].short}</span>
            <span className="sr-only">{LANG_LABELS[code].name}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const links: { label: string; href: string; onClick?: () => void }[] = [
    { label: t.nav.how, href: "#how" },
    { label: t.nav.buy, href: "#roles", onClick: () => selectRole("buyer") },
    { label: t.nav.sell, href: "#roles", onClick: () => selectRole("seller") },
    { label: t.nav.agents, href: "#agents" },
    { label: t.nav.faq, href: "#faq" },
  ];

  const handleLink = (e: React.MouseEvent, link: (typeof links)[number]) => {
    setOpen(false);
    if (link.onClick) {
      e.preventDefault();
      link.onClick();
    }
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.nav.skip}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass border-b border-line/70 shadow-[0_8px_30px_-12px_rgb(15_23_42/0.15)]" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex shrink-0 items-center" aria-label="ZoGo Realtor home">
            <Image
              src="/brand/zogo-wordmark.png"
              alt="ZoGo Realtor"
              width={480}
              height={249}
              loading="eager"
              className="h-11 w-auto"
            />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => handleLink(e, link)}
                  className="group relative rounded-full px-3.5 py-2 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
                >
                  {link.label}
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-cyan to-pink transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <LanguageSwitch />
            </div>
            <a
              href="#download"
              className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-ink/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e293b] hover:shadow-glow sm:inline-flex"
            >
              {t.nav.getApp}
              <Icon name="arrowRight" size={16} />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink shadow-sm lg:hidden"
            >
              <Icon name="menu" size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[70] lg:hidden ${open ? "visible" : "invisible"}`}
      >
        <div
          className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-x-3 top-3 rounded-[1.75rem] bg-white p-5 shadow-lift transition-all duration-400 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between">
            <Image src="/brand/zogo-wordmark.png" alt="ZoGo Realtor" width={480} height={249} className="h-10 w-auto" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.nav.closeMenu}
              className="grid h-11 w-11 place-items-center rounded-full bg-mist text-ink"
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <ul className="mt-4 grid gap-1">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => handleLink(e, link)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-cyan-soft"
                >
                  {link.label}
                  <Icon name="arrowRight" size={18} className="text-muted" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <LanguageSwitch compact />
            <a
              href="#download"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white"
            >
              {t.nav.getApp}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
