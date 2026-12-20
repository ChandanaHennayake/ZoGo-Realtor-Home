"use client";

import { useLanguage } from "../../i18n/LanguageProvider";
import { Icon, type IconName } from "../Icon";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

const LIFECYCLE_ICONS: IconName[] = ["edit", "send", "eye", "check", "globe"];

export function Lifecycle() {
  const { t } = useLanguage();
  const l = t.lifecycle;

  return (
    <section aria-labelledby="lifecycle-title" className="relative isolate overflow-hidden bg-ink py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob -top-20 left-1/4 h-80 w-80 bg-cyan/30" />
        <div className="blob right-0 bottom-0 h-72 w-72 bg-pink/20" style={{ animationDelay: "-8s" }} />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="lifecycle-title" tone="dark" eyebrow={l.eyebrow} title={l.title} subtitle={l.subtitle} />

        <ol className="relative mt-14 grid gap-6 md:grid-cols-5">
          <span aria-hidden="true" className="absolute top-7 right-[10%] left-[10%] hidden h-0.5 bg-gradient-to-r from-cyan via-violet to-pink md:block" />
          {l.steps.map((step, i) => (
            <Reveal as="li" key={step.name} delay={i * 90} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-[#1e293b] text-cyan shadow-glow">
                <Icon name={LIFECYCLE_ICONS[i]} size={22} />
              </span>
              <span>
                <span className="block text-xs font-bold tracking-widest text-cyan uppercase">0{i + 1}</span>
                <span className="mt-1 block text-lg font-bold text-white">{step.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-300">{step.desc}</span>
              </span>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mx-auto mt-14 flex max-w-3xl items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pink/15 text-pink">
            <Icon name="history" size={20} />
          </span>
          <span>
            <span className="block font-bold text-white">{l.changes}</span>
            <span className="mt-1 block text-sm leading-relaxed text-slate-300">{l.changesDesc}</span>
          </span>
        </Reveal>
      </div>
    </section>
  );
}

const JOURNEY_ICONS: IconName[] = ["heart", "calendar", "tag", "file", "key"];

export function Journey() {
  const { t } = useLanguage();
  const j = t.journey;

  const history = [
    { who: j.you, amount: j.offer1, status: j.countered, mine: true },
    { who: j.seller, amount: j.counter, status: j.countered, mine: false },
    { who: j.you, amount: j.offer2, status: j.accepted, mine: true },
  ];

  return (
    <section id="how" aria-labelledby="journey-title" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading id="journey-title" align="left" eyebrow={j.eyebrow} title={j.title} subtitle={j.subtitle} />
          <ol className="mt-10 grid gap-5">
            {j.steps.map((step, i) => (
              <Reveal as="li" key={step.name} delay={i * 70} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cyan-soft text-cyan-deep">
                  <Icon name={JOURNEY_ICONS[i]} size={20} />
                </span>
                <span>
                  <span className="block font-bold text-ink">{step.name}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted">{step.desc}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={150} className="lg:sticky lg:top-28">
          <div className="rounded-4xl border border-line bg-white p-6 shadow-lift sm:p-8">
            <p className="text-xs font-bold tracking-widest text-cyan-deep uppercase">{j.historyTitle}</p>
            <p className="mt-2 text-lg font-extrabold text-ink">{j.property}</p>
            <p className="text-sm text-muted">{j.asking}</p>
            <ol className="mt-6 grid gap-3">
              {history.map((h, i) => (
                <li
                  key={i}
                  className={`flex max-w-[85%] flex-col rounded-2xl px-4 py-3 ${
                    h.mine ? "self-end justify-self-end bg-cyan-soft" : "bg-mist"
                  }`}
                >
                  <span className="text-xs font-semibold text-muted">{h.who}</span>
                  <span className="font-extrabold text-ink">{h.amount}</span>
                  <span
                    className={`mt-1 w-fit rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      h.status === j.accepted ? "bg-cyan text-white" : "bg-violet-soft text-violet-deep"
                    }`}
                  >
                    {h.status}
                  </span>
                </li>
              ))}
            </ol>
            <ul className="mt-6 grid gap-2 border-t border-line pt-5">
              {j.rules.map((rule) => (
                <li key={rule} className="flex items-start gap-2 text-sm text-ink-soft">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-cyan-deep" strokeWidth={2.6} />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
