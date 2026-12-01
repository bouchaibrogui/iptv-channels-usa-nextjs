'use client';

import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK, planBuyLink } from '@/lib/site';
import { DirMark } from '@/components/CtaPair';

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string;
}) {
  const popular = badge === 'MOST POPULAR';
  const buyLink = planBuyLink(tier, name, price);
  return (
    <article className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm ${popular ? 'border-yellow-400 ring-2 ring-yellow-400/60' : 'border-slate-200'}`}>
      <div className={`flex items-center justify-between px-5 py-3 ${popular ? 'bg-yellow-400 text-[#16293f]' : 'bg-[#16293f] text-white'}`}>
        <h3 className="font-display text-base font-black uppercase tracking-wider">{tier} — {name}</h3>
        {badge && (
          <span className={`flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-black ${popular ? 'bg-[#16293f] text-yellow-300' : 'bg-white/15 text-white'}`}>
            <DirMark className="h-3 w-3" />{badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {perMonth && <p className="text-xs text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
        <p className="mt-2 font-display text-5xl font-black leading-none text-[#16293f]">{'$'}{price.toFixed(2)}</p>
        <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-600">
          {features.map((f) => (
            <li key={f} className="flex gap-2">
              <DirMark className="mt-0.5 h-4 w-4 shrink-0 text-[#1e3a5f]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2.5">
          <a href={buyLink} className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-bold">
            <DirMark />
            BUY NOW — SUBSCRIBE
          </a>
          <a href={TRIAL_LINK} className="rounded-xl border-2 border-slate-400/60 bg-white px-4 py-3 text-center text-sm font-bold text-slate-800 hover:border-slate-800">
            START FREE TRIAL — 24H FREE
          </a>
        </div>
        <p className="mt-3 text-center text-xs text-slate-500">
          Trial: full Premium access, no card needed. Pay only if convinced.
        </p>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plans.map((p) => (
          <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-xl border-2 border-slate-300 bg-slate-100 p-1">
          <button onClick={() => setPremium(false)} className={`rounded-lg px-6 py-2.5 font-display text-sm font-black uppercase tracking-wider ${!premium ? 'bg-[#16293f] text-white' : 'text-slate-600'}`} aria-pressed={!premium}>Basic</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-lg px-6 py-2.5 font-display text-sm font-black uppercase tracking-wider ${premium ? 'btn-buy' : 'text-slate-600'}`} aria-pressed={premium}><DirMark className="h-4 w-4" />Premium</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
    </section>
  );
}
