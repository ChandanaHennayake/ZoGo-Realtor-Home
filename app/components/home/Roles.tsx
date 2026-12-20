"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LISTINGS } from "../../data/listings";
import { useLanguage } from "../../i18n/LanguageProvider";
import { Icon } from "../Icon";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

type Role = "buyer" | "seller" | "agent";
const ROLES: Role[] = ["buyer", "seller", "agent"];

export function Roles() {
  const { t } = useLanguage();
  const [role, setRole] = useState<Role>("buyer");
  const r = t.roles;
  const current = r[role];

  // The navbar's "Sell" link selects a role from outside this component
  useEffect(() => {
    const onRole = (e: Event) => setRole((e as CustomEvent<Role>).detail);
    window.addEventListener("zogo-role", onRole);
    return () => window.removeEventListener("zogo-role", onRole);
  }, []);

  return (
    <section id="roles" aria-labelledby="roles-title" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="roles-title" eyebrow={r.eyebrow} title={r.title} subtitle={r.subtitle} />

        <div role="tablist" aria-label={r.eyebrow} className="mx-auto mt-10 flex w-fit gap-1 rounded-full border border-line bg-white p-1.5 shadow-soft">
          {ROLES.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              id={`role-tab-${key}`}
              aria-selected={role === key}
              aria-controls="role-panel"
              onClick={() => setRole(key)}
              className={`rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
                role === key ? "bg-gradient-to-r from-cyan to-violet text-white shadow-glow" : "text-ink-soft hover:bg-mist"
              }`}
            >
              {r.tabs[key]}
            </button>
          ))}
        </div>

        <div
          key={role}
          id="role-panel"
          role="tabpanel"
          aria-labelledby={`role-tab-${role}`}
          className="swap-in mt-12 grid items-center gap-12 lg:grid-cols-2"
        >
          <div>
            <h3 className="text-2xl font-extrabold text-ink sm:text-3xl">{current.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">{current.desc}</p>
            <ul className="mt-6 grid gap-3">
              {current.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan-soft text-cyan-deep">
                    <Icon name="check" size={14} strokeWidth={2.6} />
                  </span>
                  <span className="font-medium text-ink-soft">{point}</span>
                </li>
              ))}
            </ul>
            <a
              href="#download"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
            >
              {current.cta}
              <Icon name="arrowRight" size={16} />
            </a>
          </div>

          <Reveal className="relative">
            <div aria-hidden="true" className="absolute -inset-6 -z-0 rounded-[3rem] bg-gradient-to-br from-cyan/15 via-violet/10 to-pink/15" />
            <div className="relative rounded-4xl border border-line bg-white p-6 shadow-lift">
              {role === "buyer" && <BuyerMock />}
              {role === "seller" && <SellerMock />}
              {role === "agent" && <AgentMock />}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function BuyerMock() {
  const { t } = useLanguage();
  const m = t.roles.mock;
  const l = LISTINGS[1];
  return (
    <div>
      <div className="relative h-52 overflow-hidden rounded-3xl">
        <Image src={l.image.replace("w=1200", "w=800")} alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
      </div>
      <p className="mt-4 font-bold text-ink">{t.listings[l.id].title}</p>
      <p className="text-sm text-muted">{t.listings[l.id].location}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <span className="inline-flex items-center justify-center gap-2 rounded-2xl border border-line py-3 text-sm font-bold text-ink">
          <Icon name="calendar" size={16} />
          {m.scheduleVisit}
        </span>
        <span className="inline-flex items-center justify-center gap-2 rounded-2xl bg-pink py-3 text-sm font-bold text-white">
          <Icon name="tag" size={16} />
          {m.makeOffer}
        </span>
      </div>
    </div>
  );
}

function SellerMock() {
  const { t } = useLanguage();
  const m = t.roles.mock;
  const stats = [
    { label: m.published, value: "3", tone: "bg-cyan-soft text-cyan-deep" },
    { label: m.pending, value: "1", tone: "bg-violet-soft text-violet-deep" },
    { label: m.interested, value: "12", tone: "bg-pink-soft text-pink-deep" },
    { label: m.offers, value: "4", tone: "bg-mist text-ink" },
  ];
  return (
    <div>
      <p className="text-lg font-extrabold text-ink">{m.dashboard}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className={`rounded-2xl p-4 ${s.tone}`}>
            <p className="text-2xl font-extrabold">{s.value}</p>
            <p className="text-xs font-semibold">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm font-bold text-ink">{m.recent}</p>
      <ul className="mt-3 grid gap-2">
        {[
          { icon: "tag" as const, text: m.activity1 },
          { icon: "calendar" as const, text: m.activity2 },
        ].map((a) => (
          <li key={a.text} className="flex items-center gap-3 rounded-2xl border border-line px-4 py-3 text-sm font-medium text-ink-soft">
            <Icon name={a.icon} size={16} className="text-cyan-deep" />
            {a.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AgentMock() {
  const { t } = useLanguage();
  const m = t.roles.mock;
  return (
    <div>
      <div className="rounded-3xl bg-gradient-to-br from-ink to-[#1e293b] p-5 text-white">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-white/70">{m.rewards}</span>
          <Icon name="award" size={20} className="text-[#FFC542]" />
        </div>
        <p className="mt-2 text-2xl font-extrabold">{m.level}</p>
        <p className="text-sm text-white/70">{m.points}</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-cyan to-pink" />
        </div>
        <p className="mt-2 text-xs text-white/70">{m.toNext}</p>
      </div>
      <p className="mt-6 text-sm font-bold text-ink">{m.upcoming}</p>
      <ul className="mt-3 grid gap-2">
        {[
          { name: m.visit1, time: "Sat · 10:30" },
          { name: m.visit2, time: "Sun · 15:00" },
        ].map((v) => (
          <li key={v.name} className="flex items-center gap-3 rounded-2xl border border-line px-4 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-soft text-violet-deep">
              <Icon name="calendar" size={16} />
            </span>
            <span className="text-sm font-semibold text-ink">{v.name}</span>
            <span className="ml-auto text-xs font-semibold text-muted">{v.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
