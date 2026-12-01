import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

export function DirMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={className} aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9h6M7 13h10M7 17h4" />
      <path d="M16.5 8.5 19 10.5l-2.5 2" fill="none" />
    </svg>
  );
}
export const BoltMark = DirMark;

export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  buyLink,
  dark = false,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  buyLink?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={buyLink ?? BUY_LINK} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <DirMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-center text-sm font-bold transition ${
          dark
            ? 'border-2 border-white/50 text-white hover:border-white hover:bg-white/10'
            : 'border-2 border-slate-400/60 bg-white text-slate-800 hover:border-slate-800'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
