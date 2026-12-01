'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK, AZ_LETTERS } from '@/lib/site';
import { DirMark } from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans' },
  { href: '/install', label: 'Install' },
  { href: '/reseller', label: 'Reseller' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm">
        <DirMark className="h-3.5 w-3.5" />
        BUY NOW
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-slate-400/60 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:border-slate-800 sm:text-sm"
      >
        FREE TRIAL
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-yellow-400 bg-white/95 shadow-sm backdrop-blur">
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-[#16293f] px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        <DirMark className="h-4 w-4 text-yellow-300" />
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold text-yellow-300">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center" aria-label="IPTV Channels USA home">
          <Image src="/logo-channels-usa.svg" alt="IPTV Channels USA logo" width={380} height={56} className="h-10 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`font-display text-sm font-bold uppercase tracking-wider ${pathname === n.href ? 'text-[#1e3a5f]' : 'text-slate-700 hover:text-[#1e3a5f]'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden sm:block">
          <HeaderCtas />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border-2 border-slate-300 px-3 py-2 font-bold text-slate-800 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {/* A–Z directory strip */}
      <div className="hidden border-t border-slate-200 bg-[#f8fafc] md:block" aria-label="Channel directory A to Z">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-1 px-4 py-1.5">
          <span className="mr-2 text-[11px] font-black uppercase tracking-widest text-slate-500">Directory A–Z:</span>
          {AZ_LETTERS.map((l) => (
            <Link key={l} href="/#directory" className="flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold text-[#1e3a5f] hover:bg-yellow-300">
              {l}
            </Link>
          ))}
          <Link href="/blog" className="ml-2 text-[11px] font-black uppercase tracking-widest text-[#1e3a5f] underline underline-offset-2">All guides →</Link>
        </div>
      </div>
      {open && (
        <nav className="border-t-2 border-yellow-400 bg-[#16293f] px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-display font-bold uppercase tracking-wider text-white">
              {n.label}
            </Link>
          ))}
          <div className="mt-3">
            <HeaderCtas onNavigate={() => setOpen(false)} />
          </div>
        </nav>
      )}
    </header>
  );
}
