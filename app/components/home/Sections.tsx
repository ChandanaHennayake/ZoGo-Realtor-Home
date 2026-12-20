"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { AppleLogo, Icon, PlayLogo, type IconName } from "../Icon";
import { selectRole } from "../Navbar";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

const FEATURE_ICONS: IconName[] = ["map", "sliders", "chat", "bell", "lock", "history", "languages", "login"];
const FEATURE_TONES = [
  "bg-cyan-soft text-cyan-deep",
  "bg-violet-soft text-violet-deep",
  "bg-pink-soft text-pink-deep",
];

export function Features() {
  const { t } = useLanguage();
  const f = t.features;
  return (
    <section aria-labelledby="features-title" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="features-title" eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {f.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 4) * 70}>
              <div className="h-full rounded-3xl border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${FEATURE_TONES[i % 3]}`}>
                  <Icon name={FEATURE_ICONS[i]} size={22} />
                </span>
                <h3 className="mt-5 font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PERK_ICONS: IconName[] = ["pin", "shield", "trending", "award"];
const TIER_TONES = ["from-[#cd7f32] to-[#a0522d]", "from-slate-300 to-slate-500", "from-[#FFC542] to-[#e0a100]", "from-cyan to-violet"];

export function Agents() {
  const { t } = useLanguage();
  const a = t.agents;
  return (
    <section id="agents" aria-labelledby="agents-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ink via-[#1e1b4b] to-ink p-8 sm:p-12 lg:p-16">
            <div aria-hidden="true" className="blob -top-16 -right-16 -z-10 h-80 w-80 bg-violet/40" />
            <div aria-hidden="true" className="blob -bottom-20 left-10 -z-10 h-72 w-72 bg-cyan/30" style={{ animationDelay: "-9s" }} />
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-cyan uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-pink" aria-hidden="true" />
                  {a.eyebrow}
                </p>
                <h2 id="agents-title" className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {a.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-300">{a.desc}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {a.tiers.map((tier, i) => (
                    <span key={tier} className={`rounded-full bg-gradient-to-r ${TIER_TONES[i]} px-4 py-1.5 text-xs font-bold text-white shadow-md`}>
                      {tier}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => selectRole("agent")}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
                >
                  {a.cta}
                  <Icon name="arrowRight" size={16} />
                </button>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {a.perks.map((perk, i) => (
                  <li key={perk.title} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-cyan">
                      <Icon name={PERK_ICONS[i]} size={20} />
                    </span>
                    <p className="mt-4 font-bold text-white">{perk.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{perk.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useLanguage();
  const f = t.faq;
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading id="faq-title" eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
        <div className="mt-12 grid gap-3">
          {f.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 40}>
              <details className="group rounded-3xl border border-line bg-white shadow-soft open:shadow-lift">
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 font-bold text-ink">
                  {item.q}
                  <span className="faq-chevron grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-ink-soft transition-transform duration-300">
                    <Icon name="chevronDown" size={18} />
                  </span>
                </summary>
                <p className="faq-body px-6 pb-6 leading-relaxed text-muted">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="#footer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-bold text-ink shadow-soft transition-colors hover:border-cyan"
          >
            <Icon name="mail" size={16} />
            {f.contact}
          </a>
        </div>
      </div>
    </section>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Download() {
  const { t } = useLanguage();
  const d = t.download;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "invalid" | "done">("idle");

  return (
    <section id="download" aria-labelledby="download-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-cyan via-violet to-pink p-8 text-white sm:p-12 lg:p-16">
            <div aria-hidden="true" className="grid-dots absolute inset-0 -z-10 opacity-30" />
            <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-white/80 uppercase">{d.eyebrow}</p>
                <h2 id="download-title" className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                  {d.title}
                </h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/85">{d.desc}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <StoreBadge logo={<AppleLogo className="h-7 w-7" />} top={d.appStoreTop} name={d.appStore} soon={d.soon} />
                  <StoreBadge logo={<PlayLogo className="h-7 w-7" />} top={d.playTop} name={d.play} soon={d.soon} />
                </div>
              </div>

              <div className="rounded-4xl bg-white p-6 text-ink shadow-lift sm:p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-soft text-cyan-deep">
                  <Icon name="bell" size={22} />
                </span>
                <h3 className="mt-4 text-xl font-extrabold">{d.newsTitle}</h3>
                <p className="mt-1 text-sm text-muted">{d.newsDesc}</p>
                {status === "done" ? (
                  <p role="status" className="swap-in mt-6 flex items-start gap-2 rounded-2xl bg-cyan-soft p-4 text-sm font-semibold text-cyan-deep">
                    <Icon name="check" size={18} className="shrink-0" strokeWidth={2.6} />
                    {d.thanks}
                  </p>
                ) : (
                  <form
                    noValidate
                    onSubmit={(e) => {
                      e.preventDefault();
                      setStatus(EMAIL_RE.test(email.trim()) ? "done" : "invalid");
                    }}
                    className="mt-6 grid gap-3"
                  >
                    <label htmlFor="newsletter-email" className="sr-only">
                      {d.emailLabel}
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "invalid") setStatus("idle");
                      }}
                      placeholder={d.emailPh}
                      aria-invalid={status === "invalid"}
                      aria-describedby={status === "invalid" ? "newsletter-error" : undefined}
                      className="rounded-2xl border border-line bg-mist px-4 py-3.5 text-sm outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/30"
                    />
                    {status === "invalid" && (
                      <p id="newsletter-error" className="text-sm font-semibold text-pink-deep">
                        {d.invalid}
                      </p>
                    )}
                    <button type="submit" className="rounded-2xl bg-ink py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1e293b]">
                      {d.subscribe}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StoreBadge({ logo, top, name, soon }: { logo: React.ReactNode; top: string; name: string; soon: string }) {
  return (
    <span className="relative inline-flex items-center gap-3 rounded-2xl bg-ink px-5 py-3" aria-label={`${name} — ${soon}`}>
      {logo}
      <span className="leading-tight">
        <span className="block text-[10px] font-medium text-white/70">{top}</span>
        <span className="block text-base font-bold">{name}</span>
      </span>
      <span className="absolute -top-2.5 -right-2.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-pink-deep shadow">{soon}</span>
    </span>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const f = t.footer;
  const l = f.links;

  const columns: { title: string; links: { label: string; href: string; onClick?: () => void }[] }[] = [
    {
      title: f.explore,
      links: [
        { label: l.buy, href: "#roles", onClick: () => selectRole("buyer") },
        { label: l.sell, href: "#roles", onClick: () => selectRole("seller") },
        { label: l.agents, href: "#agents" },
      ],
    },
    { title: f.company, links: [{ label: l.about, href: "#" }, { label: l.careers, href: "#" }, { label: l.contact, href: "#" }] },
    { title: f.legal, links: [{ label: l.privacy, href: "#" }, { label: l.terms, href: "#" }, { label: l.cookies, href: "#" }] },
  ];
  const socials: { name: IconName; label: string }[] = [
    { name: "facebook", label: "Facebook" },
    { name: "instagram", label: "Instagram" },
    { name: "linkedin", label: "LinkedIn" },
    { name: "youtube", label: "YouTube" },
  ];

  return (
    <footer id="footer" className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Image src="/brand/zogo-wordmark.png" alt="ZoGo Realtor" width={480} height={249} className="h-12 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{f.tagline}</p>
          <ul className="mt-6 flex gap-2">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href="#"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-cyan hover:text-cyan-deep"
                >
                  <Icon name={s.name} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-bold text-ink">{col.title}</p>
            <ul className="mt-4 grid gap-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={
                      link.onClick
                        ? (e) => {
                            e.preventDefault();
                            link.onClick?.();
                          }
                        : undefined
                    }
                    className="text-sm text-muted transition-colors hover:text-cyan-deep"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} ZoGo Realtor. {f.rights}
          </p>
          <p>{f.made}</p>
          <a href="#top" className="inline-flex items-center gap-1 font-bold text-ink-soft hover:text-cyan-deep">
            {f.backToTop}
            <Icon name="arrowUp" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
