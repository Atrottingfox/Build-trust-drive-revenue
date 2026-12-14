import React from 'react';

/* Shared pieces of the lead magnet look (Sean, 12 Dec 2026): kicker, the faces row and
   marquee, and the Sean bio. Same markup as src/pages/LeadMagnet.tsx. */

export const FACES = [
  { f: '01', brand: 'Alpha Tradie' },
  { f: '06', brand: 'Million Dollar Coach' },
  { f: '02', brand: 'Seven Figure Creators' },
  { f: '09', brand: 'Laura Higgins' },
  { f: '03', brand: 'Remote Sales Institute' },
  { f: '11', brand: 'UpScale' },
  { f: '05', brand: 'Geronimo' },
  { f: '12', brand: 'Undeniable' },
  { f: '10', brand: 'CFS Health' },
  { f: '07', brand: 'Ecommerce Equation' },
];

export const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.18em] text-zinc-500">{children}</p>
);

export function FacesRow() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2.5">
        {FACES.slice(0, 5).map((p) => (
          <img key={p.f} src={`/founding/faces/${p.f}.jpg`} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover ring-2 ring-[#0B0D12] grayscale" />
        ))}
      </div>
      <p className="text-[14px] text-zinc-400">Who we've helped</p>
    </div>
  );
}

export function FacesMarquee() {
  return (
    <section className="border-t border-zinc-800/60 py-20 md:py-24" aria-label="Founders we have worked with">
      <h2 className="px-6 text-center font-display text-2xl md:text-4xl font-extrabold tracking-[-0.02em] leading-[1.15]">Who we've helped</h2>
      <div className="trusted-marquee mt-10 overflow-hidden py-4">
        <div className="trusted-track faces-track flex w-max">
          {[false, true].map((hidden) => (
            <ul key={String(hidden)} className="flex shrink-0 items-start" aria-hidden={hidden || undefined}>
              {FACES.map((p) => (
                <li key={p.f} className="group mx-4 md:mx-6 w-[120px] md:w-[150px] text-center">
                  <img src={`/founding/faces/${p.f}.jpg`} alt={hidden ? '' : p.brand} width={144} height={144} loading="lazy" className="mx-auto h-[88px] w-[88px] md:h-[120px] md:w-[120px] rounded-full object-cover ring-4 ring-zinc-900 grayscale opacity-70 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100" />
                  <p className="mt-4 text-zinc-500 text-[14px] md:text-[15px] font-semibold leading-tight transition-colors duration-300 group-hover:text-white">{p.brand}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeanBio({ kicker = "Who you'll be learning from" }: { kicker?: string }) {
  return (
    <section className="border-t border-zinc-800/60 py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-5 lg:px-8 grid md:grid-cols-[280px_1fr] gap-10 md:gap-14 items-center">
        <img src="/founding/sean.jpg" alt="Sean Fox" loading="lazy" className="w-full max-w-[260px] md:max-w-none mx-auto aspect-[4/5] object-cover rounded-2xl border border-zinc-800/60 bg-black" />
        <div>
          <Kicker>{kicker}</Kicker>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] mt-3">Sean Fox</h2>
          <p className="text-zinc-400 text-[16px] leading-relaxed mt-5">For the past 3 years I've been behind the scenes with 8 figure B2B founders doing $1M+/month, creating content that consistently drives revenue.</p>
          <p className="text-white text-[16px] font-semibold leading-relaxed mt-4">Business is a vehicle for impact, content is the engine that drives it, and revenue is the fuel.</p>
        </div>
      </div>
    </section>
  );
}
