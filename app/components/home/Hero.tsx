"use client";

import Image from "next/image";
import { LISTINGS, formatLkr } from "../../data/listings";
import { useLanguage } from "../../i18n/LanguageProvider";
import { Icon, type IconName } from "../Icon";
import { Reveal } from "../Reveal";
import { selectRole } from "../Navbar";

const ROLE_CHIPS = [
  { role: "buyer", icon: "search" },
  { role: "seller", icon: "house" },
  { role: "agent", icon: "award" },
] as const;

export function Hero() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob -top-24 -left-24 h-96 w-96 bg-cyan/40" />
        <div className="blob top-40 -right-10 h-80 w-80 bg-pink/25" style={{ animationDelay: "-6s" }} />
        <div className="blob bottom-0 left-1/3 h-72 w-72 bg-violet/25" style={{ animationDelay: "-12s" }} />
        <div className="grid-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-cyan-deep shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-cyan" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              {h.badge}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-ink sm:text-6xl lg:text-7xl">
              {h.title.map((word, i) => (
                <span key={word} className={`mr-3 inline-block ${i === h.title.length - 1 ? "text-gradient" : ""}`}>
                  {word}
                </span>
              ))}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">{h.subtitle}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-7 py-3.5 text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                {t.nav.getApp}
                <Icon name="arrowRight" size={16} />
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-soft transition-colors hover:border-cyan"
              >
                {t.nav.how}
                <Icon name="chevronDown" size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-muted">{t.roles.eyebrow}:</span>
              {ROLE_CHIPS.map(({ role, icon }) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => selectRole(role)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 font-semibold text-ink-soft transition-colors hover:border-cyan hover:text-cyan-deep"
                >
                  <Icon name={icon} size={15} />
                  {t.roles.tabs[role]}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-sm">
          <PhoneMock />
        </Reveal>
      </div>
    </section>
  );
}

function PhoneMock() {
  const { t, lang } = useLanguage();
  const h = t.hero;
  const p = t.phone;
  const listing = LISTINGS[0];
  const navIcons: IconName[] = ["house", "search", "heart", "chat", "users"];

  return (
    <div className="relative">
      <div className="relative mx-auto w-[290px] rounded-[2.75rem] border-[10px] border-ink bg-white p-4 shadow-lift">
        <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-ink" />
        <p className="text-xs font-semibold text-muted">{p.greeting}</p>
        <p className="mt-0.5 text-lg font-extrabold text-ink">{p.prompt}</p>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-mist px-3 py-2.5 text-xs text-muted">
          <Icon name="search" size={14} />
          {p.searchPh}
          <Icon name="sliders" size={14} className="ml-auto text-cyan-deep" />
        </div>
        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="font-bold text-ink">{p.featured}</span>
          <span className="font-semibold text-cyan-deep">{p.seeAll}</span>
        </div>
        <div className="mt-2 overflow-hidden rounded-2xl border border-line">
          <div className="relative h-32">
            <Image src={listing.image} alt="" fill sizes="270px" className="object-cover" />
            <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-cyan-deep">
              <Icon name="shield" size={11} />
              {t.featured.verified}
            </span>
          </div>
          <div className="p-3">
            <p className="text-xs font-bold text-ink">{t.listings[listing.id].title}</p>
            <p className="mt-0.5 text-[11px] text-muted">{t.listings[listing.id].location}</p>
            <p className="mt-1.5 text-sm font-extrabold text-pink-deep">{formatLkr(listing.price, lang)}</p>
          </div>
        </div>
        <div className="mt-4 flex justify-between border-t border-line px-1 pt-3">
          {p.nav.map((label, i) => (
            <span
              key={label}
              className={`flex flex-col items-center gap-1 text-[9px] font-semibold ${i === 0 ? "text-cyan-deep" : "text-muted"}`}
            >
              <Icon name={navIcons[i]} size={16} />
              {label}
            </span>
          ))}
        </div>
      </div>

      <FloatCard className="-left-6 top-24 animate-float sm:-left-16" icon="shield" tone="bg-cyan-soft text-cyan-deep" title={h.approved} sub={h.approvedSub} />
      <FloatCard className="-right-4 top-1/2 animate-float-slow sm:-right-14" icon="tag" tone="bg-pink-soft text-pink-deep" title={h.offer} sub={h.offerSub} />
      <FloatCard className="-left-2 bottom-10 animate-float sm:-left-10" icon="calendar" tone="bg-violet-soft text-violet-deep" title={h.visit} sub={h.visitSub} delay />
    </div>
  );
}

function FloatCard({
  className,
  icon,
  tone,
  title,
  sub,
  delay,
}: {
  className: string;
  icon: IconName;
  tone: string;
  title: string;
  sub: string;
  delay?: boolean;
}) {
  return (
    <div
      className={`glass absolute flex items-center gap-3 rounded-2xl border border-white/80 px-3.5 py-2.5 shadow-soft ${className}`}
      style={delay ? { animationDelay: "-3s" } : undefined}
    >
      <span className={`grid h-9 w-9 place-items-center rounded-xl ${tone}`}>
        <Icon name={icon} size={18} />
      </span>
      <span>
        <span className="block text-xs font-bold text-ink">{title}</span>
        <span className="block text-[11px] text-muted">{sub}</span>
      </span>
    </div>
  );
}

const TRUST_ICONS: IconName[] = ["shield", "lock", "history", "languages"];

export function TrustStrip() {
  const { t } = useLanguage();
  return (
    <section aria-label="ZoGo" className="border-y border-line bg-mist">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {t.trust.map((item, i) => (
          <Reveal key={item.title} delay={i * 80} className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-cyan-deep shadow-soft">
              <Icon name={TRUST_ICONS[i]} size={20} />
            </span>
            <span>
              <span className="block font-bold text-ink">{item.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{item.desc}</span>
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
