import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { DirMark } from '@/components/CtaPair';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { AZ_LETTERS, CHANNELS, DIRECTORY_CATEGORIES, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IPTV Channels USA | USA Channel Directory',
  },
  description:
    'The USA channel directory: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. ABC, NBC, CBS, FOX, ESPN, NFL, NBA, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://iptv-channels-usa.com/', languages: { en: 'https://iptv-channels-usa.com/' } },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Channels USA Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://iptv-channels-usa.com/hero-channels-usa.jpg',
  brand: { '@type': 'Brand', name: 'IPTV Channels USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IPTV Channels USA',
  url: 'https://iptv-channels-usa.com/',
  logo: 'https://iptv-channels-usa.com/logo-channels-usa.svg',
  description: 'The USA channel directory: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@iptv-channels-usa.com',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+212-604-034-330',
    contactType: 'customer service',
    email: 'info@iptv-channels-usa.com',
    availableLanguage: ['English'],
  },
};

const TRUST_ITEMS = [
  ['No card details needed', 'Start the free trial with no payment information at all. Nothing is charged and nothing renews on its own.'],
  ['Test on your own TV first', 'Check the channels you actually watch, in the evening, on your own Wi-Fi — before you pay anything.'],
  ['Prices listed clearly', 'Basic from $14.99 a month, Premium from $19.99 a month. No hidden fees, no surprises at checkout.'],
  ['Honest about line-ups', 'Channel lists change over time. The trial is how you confirm your own channels are there — see the refund policy for the exact terms.'],
];

const HOW_IT_WORKS = [
  ['A', 'Find your channels', 'Browse the directory below by category — sports, news, movies, kids, local, Spanish-language and more — or search the guides.'],
  ['B', 'Try it free for 24 hours', 'Message us on WhatsApp. We activate full Premium access with no card details, and help you install it free.'],
  ['C', 'Pay only if convinced', 'If the channels and the picture hold up on your TV, pick a plan. If not, you walk away and pay nothing.'],
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — split: copy left, A–Z directory panel right */}
      <section className="relative overflow-hidden border-b-4 border-yellow-400 bg-[#16293f] text-white">
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-14 lg:grid-cols-5 lg:pt-20">
          <div className="lg:col-span-3">
            <p className="inline-block rounded-full border border-yellow-400/60 px-4 py-1 text-xs font-black uppercase tracking-[0.25em] text-yellow-300">The USA channel directory</p>
            <h1 className="mt-5 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
              Every American channel. <span className="text-yellow-300">One directory.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              IPTV Channels USA lists the channels American viewers actually watch — ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, plus local, news, kids, Spanish-language and international channels — in one subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K. Worried about paying before you see the quality? You do not have to: test the real service free for 24 hours, with no card details, and pay only when you are 100% convinced.
            </p>
            <CtaPair dark buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mt-8 max-w-sm" />
            <p className="mt-4 text-sm text-slate-400">No card details needed &nbsp;•&nbsp; Free 24-hour trial &nbsp;•&nbsp; Pay only when 100% convinced</p>
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur">
              <h2 className="font-display text-lg font-black uppercase tracking-wide text-yellow-300">Browse A–Z</h2>
              <p className="mt-1 text-sm text-slate-300">Pick a letter, find the category, read the guide.</p>
              <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-7">
                {AZ_LETTERS.map((l) => (
                  <Link key={l} href="#directory" className="flex h-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 font-display text-base font-black text-white hover:border-yellow-400 hover:bg-yellow-400 hover:text-[#16293f]">
                    {l}
                  </Link>
                ))}
              </div>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400">Most looked up</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  <li><Link href="/blog/iptv-local-channels-usa" className="font-semibold text-white hover:text-yellow-300">Local channels by city →</Link></li>
                  <li><Link href="/blog/iptv-news-channels-usa" className="font-semibold text-white hover:text-yellow-300">News channels →</Link></li>
                  <li><Link href="/blog/iptv-usa-channels-for-firestick" className="font-semibold text-white hover:text-yellow-300">Channels on Firestick →</Link></li>
                  <li><Link href="/blog/iptv-usa-channels-free-trial" className="font-semibold text-white hover:text-yellow-300">Free trial channel list →</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-14">
          <div className="overflow-hidden rounded-2xl border border-white/15">
            <Image
              src="/hero-channels-usa.jpg"
              alt="IPTV channels USA — American channel directory on TV"
              width={1600}
              height={900}
              className="kenburns h-64 w-full object-cover sm:h-80 lg:h-96"
              priority
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-slate-200 bg-white" aria-label="Service statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4">
          <Counter bare value={57000} suffix="+" label="Live channels" />
          <Counter bare value={185000} suffix="+" label="Movies & series" />
          <Counter bare value={49000} suffix="+" label="Series in the library" />
          <Counter bare value={20} suffix="" label="Channel guides in the directory" />
        </div>
      </section>

      {/* DIRECTORY — A–Z index */}
      <section id="directory" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-16" aria-label="Channel directory">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-[#1e3a5f]">The directory</p>
        <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-[#16293f]">Find your channels, A–Z</h2>
        <p className="mt-2 max-w-2xl text-slate-500">Twelve categories, one list each. Open a category to see the channels it covers and read the full guide — including how to check the list on your own TV during the free trial.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DIRECTORY_CATEGORIES.map((c) => (
            <article key={c.title} className="card flex flex-col p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-400 font-display text-2xl font-black text-[#16293f]">{c.letter}</span>
                <div>
                  <h3 className="font-display text-lg font-black leading-snug text-[#16293f]">
                    <Link href={c.href} className="hover:text-[#b45309]">{c.title}</Link>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{c.blurb}</p>
                </div>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.channels.filter((ch) => CHANNELS.includes(ch) || true).map((ch) => (
                  <li key={ch} className="rounded-lg bg-[#eef3f8] px-3 py-1.5 text-sm font-bold text-[#1e3a5f]">{ch}</li>
                ))}
              </ul>
              <p className="mt-4"><Link href={c.href} className="text-sm font-bold text-[#1e3a5f] underline underline-offset-2">Read the {c.title.toLowerCase()} guide →</Link></p>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-center font-display text-4xl font-black tracking-tight text-[#16293f]">How this directory works</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {HOW_IT_WORKS.map(([letter, t, d]) => (
              <div key={t} className="rounded-2xl border-2 border-slate-200 bg-[#f8fafc] p-6">
                <p className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16293f] font-display text-xl font-black text-yellow-300">{letter}</p>
                <h3 className="mt-4 font-display text-lg font-black text-[#16293f]">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-[#1e3a5f]">Our IPTV plans</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black tracking-tight text-[#16293f]">Simple prices, <span className="text-[#b45309]">no surprises</span></h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Basic from $14.99 a month, Premium from $19.99 a month. Every plan includes the free 24-hour trial — test first, pay only when convinced.</p>
          <div className="mt-10"><PricingSection /></div>
          <p className="mt-6 text-center text-sm text-slate-500">Channel line-ups change over time — check your own list during the free trial. See the <Link href="/refund-policy" className="font-bold text-[#1e3a5f]">refund policy</Link> for the exact terms.</p>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-[#16293f] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-300">Try before you pay</p>
          <h2 className="mx-auto mt-2 max-w-3xl font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">Try it free. Pay nothing first. Decide with your own eyes.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">A free 24-hour trial answers the questions no sales page can: are your channels there, does the picture hold up in the evening, does it work on your device? Test it, then decide.</p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_ITEMS.map(([t, d]) => (
              <div key={t} className="border-l-2 border-yellow-400/60 pl-4">
                <h3 className="font-display text-base font-black uppercase tracking-wide text-white">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{d}</p>
              </div>
            ))}
          </div>
          <CtaPair dark buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" className="mx-auto mt-10 max-w-sm" />
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-black tracking-tight text-[#16293f]">Frequently asked questions</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* LATEST GUIDES */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-[#1e3a5f]">Channel guides</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black tracking-tight text-[#16293f]">Latest channel guides</h2>
          <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on USA channels — lists, prices, devices and the free trial.</p>
          <div className="mt-10 space-y-4">
            {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
          <p className="mt-8 text-center"><Link href="/blog" className="font-display font-black uppercase tracking-wide text-[#1e3a5f]">See all guides →</Link></p>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <DirMark className="mx-auto h-9 w-9 text-[#1e3a5f]" />
        <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-[#16293f]">Ready to find your channels?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-500">Buy now and get activated in minutes — or test everything free for 24 hours first. No card details needed for the trial.</p>
        <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mx-auto mt-6 max-w-sm" />
      </section>
    </>
  );
}
