import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import SEO from '../components/SEO';
import { LEAD_MAGNETS } from '../content/lead-magnets';

/*
  /lead-links. A tracked link per post (Sean, 12 Dec 2026). Pick the lead magnet, where the
  post is and its name; copy the link into the caption, bio, ManyChat reply or ad. Every lead
  from it then carries utm_source / utm_medium / utm_content, which lands on their GHL contact
  (note + src-<source> tag) and in the Slack signup line. Private: noindex, not linked.
*/

const PLACES: { label: string; source: string; medium: string }[] = [
  { label: 'Instagram reel', source: 'instagram', medium: 'reel' },
  { label: 'Instagram story', source: 'instagram', medium: 'story' },
  { label: 'Instagram bio', source: 'instagram', medium: 'bio' },
  { label: 'ManyChat DM', source: 'instagram', medium: 'manychat' },
  { label: 'YouTube video', source: 'youtube', medium: 'video' },
  { label: 'LinkedIn post', source: 'linkedin', medium: 'post' },
  { label: 'Email', source: 'email', medium: 'email' },
  { label: 'Meta ad', source: 'meta', medium: 'paid' },
];

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export default function LeadLinks() {
  const [magnet, setMagnet] = useState(LEAD_MAGNETS[0].slug);
  const [place, setPlace] = useState(0);
  const [post, setPost] = useState('');
  const [copied, setCopied] = useState(false);

  const url = useMemo(() => {
    const m = LEAD_MAGNETS.find((x) => x.slug === magnet)!;
    const p = PLACES[place];
    const q = new URLSearchParams({ utm_source: p.source, utm_medium: p.medium });
    if (post.trim()) q.set('utm_content', slugify(post));
    return `https://authorityengine.com.au${m.path}?${q.toString()}`;
  }, [magnet, place, post]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch { /* select it by hand */ }
  };

  const field = 'w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-[16px] text-white focus:border-zinc-400 focus:outline-none';
  return (
    <div className="min-h-screen bg-[#0B0D12] text-white">
      <SEO title="Lead links" description="Tracked links for lead magnets." path="/lead-links" noIndex />
      <div className="max-w-xl mx-auto px-5 pt-32 pb-24">
        <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em]">Lead links</h1>
        <p className="mt-3 text-zinc-400">One link per post, so every lead shows which post brought them.</p>
        <div className="mt-10 space-y-5">
          <label className="block">
            <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Lead magnet</span>
            <select value={magnet} onChange={(e) => setMagnet(e.target.value)} className={`${field} mt-2`}>
              {LEAD_MAGNETS.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Where it goes</span>
            <select value={place} onChange={(e) => setPlace(Number(e.target.value))} className={`${field} mt-2`}>
              {PLACES.map((p, i) => <option key={p.label} value={i}>{p.label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Post name</span>
            <input value={post} onChange={(e) => setPost(e.target.value)} placeholder="e.g. whatsapp anxiety teardown" className={`${field} mt-2`} />
          </label>
        </div>
        <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
          <p className="break-all font-mono text-[14px] text-zinc-200">{url}</p>
          <button type="button" onClick={copy} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-zinc-900">
            {copied ? <><Check className="h-4 w-4" /> Copied</> : <><Copy className="h-4 w-4" /> Copy link</>}
          </button>
        </div>
      </div>
    </div>
  );
}
