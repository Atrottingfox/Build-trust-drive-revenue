import React from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Tabs } from '../components/undeniable/Bits';
import PasswordGate from '../components/PasswordGate';

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={className}>{children}</section>;
}

function Wrap({ children }: { children: React.ReactNode }) {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <Section>{children}</Section>
      </div>
    </section>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4">{children}</p>;
}

function H2({ children, className = 'mb-8' }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-3xl md:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08] ${className}`}>
      {children}
    </h2>
  );
}

function H3({ n, children }: { n?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 mb-4">
      {n && <span className="font-display text-xl font-extrabold text-blue-400">{n}</span>}
      <h3 className="font-display text-xl md:text-2xl font-extrabold text-white leading-tight">{children}</h3>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-7 shadow-[0_1px_0_rgba(255,255,255,0.04)_inset]">
      <p className="font-display text-xl font-extrabold text-white mb-5 pb-4 border-b border-zinc-800">{title}</p>
      {children}
    </div>
  );
}

function List({ items, numbered = false }: { items: React.ReactNode[]; numbered?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-zinc-400 text-[1rem] leading-relaxed">
          <span className="text-blue-400 font-semibold min-w-[1.25rem] flex-shrink-0">{numbered ? `${i + 1}.` : '-'}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function P({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-zinc-400 text-[1rem] leading-relaxed ${className}`}>{children}</p>;
}

/* ---------------- Tom's data (Sandcastles, 481 Instagram posts, 2 Dec 2025 to 30 Nov 2026).
   Each post is measured against the 30 posts around it (rolling baseline). ---------------- */

type Post = { x: number; views: number; date: string; topic: string; line: string; url: string };

const TIERS: { label: string; action: string; count: number; posts: Post[] }[] = [
  {
    label: '10 x above baseline',
    action: 'Repurpose first',
    count: 5,
    posts: [
      { x: 18.6, views: 296823, date: '27 Jul', topic: 'De-influencing the guru industry', line: "Don't feel bad if chasing your dreams actually requires work.", url: 'https://www.instagram.com/reel/DbSc8tGTSbo/' },
      { x: 14.0, views: 238912, date: '15 Mar', topic: 'Goal setting and focus', line: 'Where could you be six months from today?', url: 'https://www.instagram.com/reel/DV52N1JE4sb/' },
      { x: 12.0, views: 213844, date: '1 Jan', topic: 'Your journey and backstory', line: "If 2026 becomes the year you finally start chasing your own dream, trust me, it's worth it", url: 'https://www.instagram.com/reel/DS9kETbk1Pl/' },
      { x: 11.7, views: 194746, date: '13 Jan', topic: 'Packaging, production and writing', line: 'Packaging > everything.', url: 'https://www.instagram.com/reel/DTbtDNsk4YF/' },
      { x: 11.5, views: 166666, date: '30 Apr', topic: 'Audience targeting', line: 'Speak at the level of your audiences pain.', url: 'https://www.instagram.com/reel/DXwWNElzVaf/' },
    ],
  },
  {
    label: '5 x above baseline',
    action: 'Repurpose second',
    count: 10,
    posts: [
      { x: 9.7, views: 165834, date: '6 Apr', topic: 'Money mindset and ambition', line: 'I firmly believe there is a greater ROI in renting in a wealthy suburb vs buying a home in a shitty suburb.', url: 'https://www.instagram.com/reel/DWzkLpqkxoa/' },
      { x: 8.9, views: 99001, date: '23 Sep', topic: 'Low prep formats and systems', line: "It's 2.5 hours after lunch", url: 'https://www.instagram.com/reel/DdolTojhkoB/' },
      { x: 7.9, views: 130647, date: '29 Mar', topic: 'Revenue goal maths', line: "If you want to figure out your exact numbers, based on your exact offer, I've built a free tool...", url: 'https://www.instagram.com/reel/DWd2Arvk3rc/' },
      { x: 7.5, views: 126565, date: '15 Jun', topic: 'Milestones and life moments', line: 'In case any of you are looking to get yourselves something special', url: 'https://www.instagram.com/reel/DZmr8NhTKk4/' },
      { x: 7.1, views: 56658, date: '13 Oct', topic: 'Conversion psychology', line: 'I paid $20,000 for this photo', url: 'https://www.instagram.com/reel/Dec8HLShPod/' },
      { x: 6.1, views: 114453, date: '2 Dec 25', topic: 'Money mindset and ambition', line: 'Never settle.', url: 'https://www.instagram.com/reel/DRxhIG3k-T7/' },
      { x: 5.7, views: 109841, date: '10 Apr', topic: 'Packaging, production and writing', line: 'Prioritize the stuff that moved the needle', url: 'https://www.instagram.com/reel/DW7zkJoE1OS/' },
      { x: 5.4, views: 104348, date: '7 Mar', topic: 'Tracking your numbers', line: 'If you want our help using the system we and our students use to track, understand & utilize your numbers...', url: 'https://www.instagram.com/reel/DVlHB0SE5rJ/' },
      { x: 5.3, views: 41455, date: '11 Oct', topic: 'Money mindset and ambition', line: "Make sure you actually enjoy the journey whilst you're on the way there.", url: 'https://www.instagram.com/reel/DeWFnL8BX6S/' },
      { x: 5.0, views: 52551, date: '9 Nov', topic: 'Content to sales system', line: 'How to use your ig profile', url: 'https://www.instagram.com/reel/Dff_pPZBabw/' },
    ],
  },
  {
    label: '3 x above baseline',
    action: 'Repurpose third',
    count: 6,
    posts: [
      { x: 4.0, views: 38424, date: '15 Nov', topic: 'Personality over topic', line: 'Your unique advantage is you', url: 'https://www.instagram.com/reel/DfxfyZFqrii/' },
      { x: 3.9, views: 70152, date: '18 Apr', topic: 'Revenue goal maths', line: 'What is your idealistic hourly rate?', url: 'https://www.instagram.com/reel/DXRZEXGk7G2/' },
      { x: 3.5, views: 32190, date: '20 Nov', topic: 'Money mindset and ambition', line: "Not the advice I'd give everyone, but to some of you, it's definitely worth it.", url: 'https://www.instagram.com/reel/Df-kbEBz-i8/' },
      { x: 3.3, views: 57520, date: '19 Apr', topic: 'Coaching and workshop delivery', line: 'Comment "Build" if you want to join Time to Build', url: 'https://www.instagram.com/reel/DXUDAXZE9yS/' },
      { x: 3.2, views: 51361, date: '5 Apr', topic: 'Time, energy and team', line: "A part of me still doesn't believe in myself", url: 'https://www.instagram.com/reel/DWv7xMVE7gz/' },
      { x: 3.2, views: 44150, date: '1 Jul', topic: 'Long game patience', line: "You're on the right path, you just haven't been on it long enough yet", url: 'https://www.instagram.com/reel/DaPsy2yz3Hi/' },
    ],
  },
];

const TOPICS: [string, number, string][] = [
  ['Revenue goal maths', 9, '78%'],
  ['Packaging, production and writing', 10, '30%'],
  ['Money mindset and ambition', 31, '29%'],
  ['Milestones and life moments', 15, '27%'],
  ['Audience targeting', 9, '22%'],
  ['Your journey and backstory', 14, '21%'],
  ['Views vs revenue', 10, '20%'],
];

const TOPIC_POSTS: Record<string, Post[]> = {
  "Revenue goal maths": [
    { x: 7.9, views: 130647, date: "29 Mar", topic: "Revenue goal maths", line: "If you want to figure out your exact numbers, based on your exact offer, I\u2019ve built a free tool that helps you build...", url: "https://www.instagram.com/reel/DWd2Arvk3rc/" },
    { x: 3.9, views: 70152, date: "18 Apr", topic: "Revenue goal maths", line: "What is your idealistic hourly rate?", url: "https://www.instagram.com/reel/DXRZEXGk7G2/" },
    { x: 2.9, views: 53847, date: "11 Apr", topic: "Revenue goal maths", line: "Make sure you know what you\u2019re working for \ud83e\udee1", url: "https://www.instagram.com/reel/DW-pV3WE8ya/" },
    { x: 2.7, views: 49695, date: "26 Feb", topic: "Revenue goal maths", line: "If you want my help building your knowledge business, comment \u201cBuild\u201d down below \ud83d\udc47", url: "https://www.instagram.com/reel/DVM4SYbE7FX/" },
    { x: 2.6, views: 37252, date: "12 May", topic: "Revenue goal maths", line: "The math on my $10M/yr revenue goal Comment \u201cBuild\u201d to join us \u2705", url: "https://www.instagram.com/reel/DYO2pDEThJV/" },
    { x: 2.2, views: 34672, date: "20 Jan", topic: "Revenue goal maths", line: "Based on my 2025 numbers, my hourly rate was $722.10 for every hour I worked. In order to reach my goals for 2026, my...", url: "https://www.instagram.com/reel/DTueQNKkxwR/" },
    { x: 2.2, views: 38931, date: "8 Jun", topic: "Revenue goal maths", line: "Make sure you know what you\u2019re actually working for \ud83e\udee1", url: "https://www.instagram.com/reel/DZUqsPbztnQ/" },
    { x: 1.9, views: 31746, date: "17 Mar", topic: "Revenue goal maths", line: "I just wanna do my long runs at 8am, eat out every night and drive a 911.", url: "https://www.instagram.com/reel/DV-5SYek595/" },
    { x: 0.9, views: 8491, date: "7 Oct", topic: "Revenue goal maths", line: "More content, an easy first yes & a product that makes more than $1,000 per customer. Rinse and repeat till you hit $...", url: "https://www.instagram.com/reel/DeLecroug8E/" },
  ],
  "Packaging, production and writing": [
    { x: 11.7, views: 194746, date: "13 Jan", topic: "Packaging, production and writing", line: "Packaging > everything. An incredible video with average packaging won\u2019t be seen. Incredible packaging, with an avera...", url: "https://www.instagram.com/reel/DTbtDNsk4YF/" },
    { x: 5.7, views: 109841, date: "10 Apr", topic: "Packaging, production and writing", line: "Prioritize the stuff that moved the needle", url: "https://www.instagram.com/reel/DW7zkJoE1OS/" },
    { x: 2.2, views: 20507, date: "18 Nov", topic: "Packaging, production and writing", line: "\u201cBeing a content creator is easy\u201d", url: "https://www.instagram.com/reel/Df5FkjQq12u/" },
    { x: 1.6, views: 22561, date: "17 Jul", topic: "Packaging, production and writing", line: "Learn the skill, master the game", url: "https://www.instagram.com/reel/Da5Hu42zEpM/" },
    { x: 1.2, views: 18061, date: "26 May", topic: "Packaging, production and writing", line: "A great question to ask yourself is: \u201cWhat would my dream YouTube channel look like\u201d If success were guaranteed and a...", url: "https://www.instagram.com/reel/DYzKsWHTGVo/" },
    { x: 1.0, views: 10624, date: "19 Sep", topic: "Packaging, production and writing", line: "Most people read at a fifth grade level", url: "https://www.instagram.com/reel/DdfJD50BNcI/" },
    { x: 0.8, views: 15675, date: "17 Dec 25", topic: "Packaging, production and writing", line: "Learn to play the game.", url: "https://www.instagram.com/reel/DSXT85sE9a7/" },
    { x: 0.7, views: 12690, date: "8 Apr", topic: "Packaging, production and writing", line: "Are you baking a cake? Or putting icing on a piece of dog sh*t? Btw, I just gave my students an entire masterclass on...", url: "https://www.instagram.com/reel/DW2j9yaE6oF/" },
    { x: 0.7, views: 12937, date: "22 Feb", topic: "Packaging, production and writing", line: "Stop being a dork, write how you speak. Warmest regards, Tom \ud83e\udd0d Comment \u201cBuild\u201d to work with me to grow your knowledge...", url: "https://www.instagram.com/reel/DVDVoLmE7ri/" },
    { x: 0.7, views: 10456, date: "3 Aug", topic: "Packaging, production and writing", line: "Are you writing copy that describes the fresh pair of undies you finally change into after a long haul flight in econ...", url: "https://www.instagram.com/reel/DbkxU-gzRCX/" },
  ],
  "Money mindset and ambition": [
    { x: 9.7, views: 165834, date: "6 Apr", topic: "Money mindset and ambition", line: "I firmly believe there is a greater ROI in renting in a wealthy suburb vs buying a home in a shitty suburb.", url: "https://www.instagram.com/reel/DWzkLpqkxoa/" },
    { x: 6.1, views: 114453, date: "2 Dec 25", topic: "Money mindset and ambition", line: "Never settle.", url: "https://www.instagram.com/reel/DRxhIG3k-T7/" },
    { x: 5.3, views: 41455, date: "11 Oct", topic: "Money mindset and ambition", line: "Make sure you actually enjoy the journey whilst you\u2019re on the the way there.", url: "https://www.instagram.com/reel/DeWFnL8BX6S/" },
    { x: 3.5, views: 32190, date: "20 Nov", topic: "Money mindset and ambition", line: "Not the advice I\u2019d give everyone, but to some of you, it\u2019s definitely worth it.", url: "https://www.instagram.com/reel/Df-kbEBz-i8/" },
    { x: 2.8, views: 22712, date: "9 Oct", topic: "Money mindset and ambition", line: "If I were to boil this video down to one sentence for my guys and gals here stuck at the starting line: Find someone...", url: "https://www.instagram.com/reel/DeSk6LszqZt/" },
    { x: 2.7, views: 38528, date: "2 Jul", topic: "Money mindset and ambition", line: "This advice isn\u2019t for everyone, but for those of you who grew up like I did, and have made a bit of money; maybe go s...", url: "https://www.instagram.com/reel/DaTtp9KztpN/" },
    { x: 2.4, views: 26742, date: "14 Sep", topic: "Money mindset and ambition", line: "The power of having no backstop", url: "https://www.instagram.com/reel/DdSRDw5h0su/" },
    { x: 2.4, views: 24633, date: "1 Oct", topic: "Money mindset and ambition", line: "Are you someone you would admire?", url: "https://www.instagram.com/reel/Dd9LlYOBTsd/" },
    { x: 2.3, views: 42473, date: "5 Dec 25", topic: "Money mindset and ambition", line: "If you\u2019ve been following me long enough, you\u2019ve witnessed my own scarcity mindset melt away in real time.", url: "https://www.instagram.com/reel/DR5S86QE1i_/" },
    { x: 1.8, views: 21402, date: "30 Sep", topic: "Money mindset and ambition", line: "You\u2019re terrified of making money", url: "https://www.instagram.com/reel/Dd5jMf_xdfV/" },
    { x: 1.5, views: 24051, date: "2 Jun", topic: "Money mindset and ambition", line: "All the traits you admire in others, you too have in yourself.", url: "https://www.instagram.com/reel/DZFP7mrTxEK/" },
    { x: 1.4, views: 18446, date: "6 May", topic: "Money mindset and ambition", line: "The thing that really surprised me when I first started meeting super successful people, is that they\u2019re all normal....", url: "https://www.instagram.com/reel/DX_s_CEzY-m/" },
    { x: 1.4, views: 24950, date: "11 Apr", topic: "Money mindset and ambition", line: "Profit is freedom", url: "https://www.instagram.com/reel/DXAcX1KE5m6/" },
    { x: 1.3, views: 21566, date: "17 Jan", topic: "Money mindset and ambition", line: "Definitely not the advice I\u2019d give everyone; but if you\u2019re someone who\u2019s givin\u2019 this life a bit of a nudge, then mayb...", url: "https://www.instagram.com/reel/DTmab4aE_AT/" },
    { x: 1.3, views: 11121, date: "9 Oct", topic: "Money mindset and ambition", line: "Does seeing other people succeed make you feel inspired? Or resentful?", url: "https://www.instagram.com/reel/DeQ2FvutPZr/" },
    { x: 1.1, views: 19801, date: "20 Feb", topic: "Money mindset and ambition", line: "Run your own business, it\u2019s way better.", url: "https://www.instagram.com/reel/DU-n7Bvk9Vn/" },
    { x: 1.1, views: 9365, date: "9 Oct", topic: "Money mindset and ambition", line: "4 money beliefs you need\u2026", url: "https://www.instagram.com/reel/DeRx-EzBD06/" },
    { x: 1.1, views: 9502, date: "7 Oct", topic: "Money mindset and ambition", line: "Life after hitting $100k a month", url: "https://www.instagram.com/reel/DeNfUIRhTe3/" },
    { x: 1.0, views: 15764, date: "7 Feb", topic: "Money mindset and ambition", line: "Your income is extremely fair. If you want to make more; be the cause of more change.", url: "https://www.instagram.com/reel/DUdDUIQE8B-/" },
    { x: 1.0, views: 14290, date: "23 Jan", topic: "Money mindset and ambition", line: "Your goals are gonna require nothing short of obsession.", url: "https://www.instagram.com/reel/DT2f9MGExU5/" },
    { x: 1.0, views: 14379, date: "3 Feb", topic: "Money mindset and ambition", line: "Repeat after me; you can be a good person AND want to get disgustingly rich.", url: "https://www.instagram.com/reel/DUSrhc0E6F2/" },
    { x: 1.0, views: 14975, date: "9 Feb", topic: "Money mindset and ambition", line: "The greatest wealth building opportunity of our lifetimes.", url: "https://www.instagram.com/reel/DUh6Jf_kxVL/" },
    { x: 0.9, views: 17791, date: "4 Dec 25", topic: "Money mindset and ambition", line: "No one buys a ticket to some place better.", url: "https://www.instagram.com/reel/DR2qqMPE_HQ/" },
    { x: 0.9, views: 9265, date: "26 Oct", topic: "Money mindset and ambition", line: "The thing I wish I knew sooner\u2026", url: "https://www.instagram.com/reel/De9qYucB_tf/" },
    { x: 0.9, views: 13642, date: "9 Feb", topic: "Money mindset and ambition", line: "You might be addicted to an identity that is no longer serving you.", url: "https://www.instagram.com/reel/DUh7YDck6St/" },
    { x: 0.8, views: 15790, date: "16 Dec 25", topic: "Money mindset and ambition", line: "Nothing is ever wasted, put your resources to good use.", url: "https://www.instagram.com/reel/DSUXBqNE6z-/" },
    { x: 0.8, views: 12599, date: "5 Apr", topic: "Money mindset and ambition", line: "The moment you label someone as having something you don\u2019t, you\u2019ve put yourself down by comparison. If you want to wi...", url: "https://www.instagram.com/reel/DWu8bkCE3Kw/" },
    { x: 0.7, views: 11617, date: "20 Jan", topic: "Money mindset and ambition", line: "The law of affection; if you want to make millions, help millions. So it\u2019s okay to be selfish, and want to get rich,...", url: "https://www.instagram.com/reel/DTt3CrRkxfv/" },
    { x: 0.7, views: 7160, date: "5 Oct", topic: "Money mindset and ambition", line: "More confidence = more money", url: "https://www.instagram.com/reel/DeHeyT_hSk0/" },
    { x: 0.7, views: 9784, date: "3 Feb", topic: "Money mindset and ambition", line: "Your results are directly proportional to the results you create for others. Therefor, to get what you want out of li...", url: "https://www.instagram.com/reel/DUSoszfk0xn/" },
    { x: 0.7, views: 9690, date: "4 Feb", topic: "Money mindset and ambition", line: "If you can be the source of more change in the world, you will make more money.", url: "https://www.instagram.com/reel/DUVROrIExNv/" },
  ],
  "Milestones and life moments": [
    { x: 7.5, views: 126565, date: "15 Jun", topic: "Milestones and life moments", line: "In case any of you are looking to get yourselves something special \ud83e\udee1", url: "https://www.instagram.com/reel/DZmr8NhTKk4/" },
    { x: 2.5, views: 39247, date: "20 Jan", topic: "Milestones and life moments", line: "Do I grip it and rip it? Or be a responsible, boring adult \ud83d\udc68", url: "https://www.instagram.com/reel/DTuk0Sik9WJ/" },
    { x: 2.5, views: 27602, date: "22 Sep", topic: "Milestones and life moments", line: "I cannot be the only one who feels this way \ud83e\udd14", url: "https://www.instagram.com/reel/DdlR3ZMzt31/" },
    { x: 2.5, views: 32483, date: "4 Sep", topic: "Milestones and life moments", line: "Married my best friend \ud83e\udd0d", url: "https://www.instagram.com/reel/Dc2FU8uTChd/" },
    { x: 1.7, views: 28010, date: "31 Jul", topic: "Milestones and life moments", line: "Flex the delta", url: "https://www.instagram.com/reel/DbdKxjuT5N-/" },
    { x: 1.6, views: 14270, date: "7 Oct", topic: "Milestones and life moments", line: "Send help", url: "https://www.instagram.com/reel/DeLbJWrTBlV/" },
    { x: 1.5, views: 12011, date: "13 Oct", topic: "Milestones and life moments", line: "5 must read books.", url: "https://www.instagram.com/reel/DecFKw2BMfB/" },
    { x: 1.2, views: 22071, date: "21 Feb", topic: "Milestones and life moments", line: "Shoutout to @higherupwellness & @leoskepi - love your work boys", url: "https://www.instagram.com/reel/DVAhtCtk4oH/" },
    { x: 1.2, views: 22680, date: "27 Feb", topic: "Milestones and life moments", line: "29 today \ud83e\udee1", url: "https://www.instagram.com/reel/DVRfteBEwEW/" },
    { x: 1.2, views: 18392, date: "20 Jan", topic: "Milestones and life moments", line: "Btw, the books I\u2019ve read this year so far are: 1\ufe0f\u20e3 The Millionaire Fastlane, by MJ DeMarco (10/10 brilliant) 2\ufe0f\u20e3 Psyc...", url: "https://www.instagram.com/reel/DTuAo3TE4tM/" },
    { x: 1.1, views: 18175, date: "5 Apr", topic: "Milestones and life moments", line: "Be honest, what was your answer?", url: "https://www.instagram.com/reel/DWvGjM8k8qX/" },
    { x: 1.0, views: 18993, date: "18 Dec 25", topic: "Milestones and life moments", line: "Feeling healthier, happier, and more fulfilled leaving 2025 than I started it. And all things considered, I\u2019m bloody...", url: "https://www.instagram.com/reel/DSatnD9E-EU/" },
    { x: 1.0, views: 16277, date: "14 Feb", topic: "Milestones and life moments", line: "Love u Kyle", url: "https://www.instagram.com/reel/DUu9x5kE_dZ/" },
    { x: 0.9, views: 16281, date: "23 Mar", topic: "Milestones and life moments", line: "To this day I am still left handed for writing and right handed for everything else \ud83e\udd37\u200d\u2642\ufe0f", url: "https://www.instagram.com/reel/DWOZzUwE6YC/" },
    { x: 0.5, views: 4463, date: "9 Oct", topic: "Milestones and life moments", line: "Little breathe of fresh air", url: "https://www.instagram.com/reel/DeQ31xJvKoq/" },
  ],
  "Audience targeting": [
    { x: 11.5, views: 166666, date: "30 Apr", topic: "Audience targeting", line: "Speak at the level of your audiences pain.", url: "https://www.instagram.com/reel/DXwWNElzVaf/" },
    { x: 2.2, views: 25518, date: "24 Sep", topic: "Audience targeting", line: "You\u2019re only ever speaking to your recent 10% of followers", url: "https://www.instagram.com/reel/DdsBDlqBHQG/" },
    { x: 1.6, views: 27214, date: "19 Mar", topic: "Audience targeting", line: "I don\u2019t have a niche, I have Ben and Grace.", url: "https://www.instagram.com/reel/DWEFon1kyiU/" },
    { x: 1.2, views: 17152, date: "16 Jul", topic: "Audience targeting", line: "Comment \u201cViewer\u201d and I\u2019ll send it over \ud83e\udee1", url: "https://www.instagram.com/reel/Da2Tgg9zMZq/" },
    { x: 1.1, views: 16392, date: "12 Feb", topic: "Audience targeting", line: "Make content your younger self needed most.", url: "https://www.instagram.com/reel/DUp1-Y6E12f/" },
    { x: 0.9, views: 9919, date: "21 Sep", topic: "Audience targeting", line: "Get clear about who you\u2019re talking to and start posting.", url: "https://www.instagram.com/reel/DdkTQ5sTZ8e/" },
    { x: 0.7, views: 11443, date: "26 Jul", topic: "Audience targeting", line: "If it sounds like you fit the bill, comment \u201cBuild\u201d down below, I\u2019d love to help you \ud83e\udd1d", url: "https://www.instagram.com/reel/DbQcSIdTXtE/" },
    { x: 0.7, views: 6225, date: "27 Nov", topic: "Audience targeting", line: "What people get wrong about personal branding. #explore #contentcreator", url: "https://www.instagram.com/reel/DgQGCGbIKTa/" },
    { x: 0.6, views: 10562, date: "29 Jul", topic: "Audience targeting", line: "Comment \u201cBuild\u201d down below, let\u2019s work together to grow your education business \ud83e\udd1d", url: "https://www.instagram.com/reel/DbX9EROzPoz/" },
  ],
  "Your journey and backstory": [
    { x: 12.0, views: 213844, date: "1 Jan", topic: "Your journey and backstory", line: "If 2026 becomes the year you finally start chasing your own dream, trust me, it\u2019s worth it \ud83e\udd1d", url: "https://www.instagram.com/reel/DS9kETbk1Pl/" },
    { x: 2.4, views: 45779, date: "13 Mar", topic: "Your journey and backstory", line: "It\u2019s been quite the journey from June 2022 till today.", url: "https://www.instagram.com/reel/DV0mz9iEx0b/" },
    { x: 2.1, views: 21068, date: "8 Nov", topic: "Your journey and backstory", line: "The art of choosing", url: "https://www.instagram.com/reel/Dfda4lLBSb3/" },
    { x: 1.8, views: 26984, date: "7 Feb", topic: "Your journey and backstory", line: "I\u2019ve never seen myself as talented or gifted at anything. I\u2019m a painfully normal dude with a slightly above average w...", url: "https://www.instagram.com/reel/DUdJU4kE3eu/" },
    { x: 1.4, views: 20663, date: "23 Jul", topic: "Your journey and backstory", line: "My entire life was changed forever 10 years ago, from one decision", url: "https://www.instagram.com/reel/DbIoyU1TDGq/" },
    { x: 1.1, views: 12062, date: "18 Sep", topic: "Your journey and backstory", line: "The hunger of impact", url: "https://www.instagram.com/reel/DdckNduBq0z/" },
    { x: 1.1, views: 15453, date: "4 Feb", topic: "Your journey and backstory", line: "I think a lot of you would be surprised by how much I\u2019m just winging this shit \ud83e\udee1", url: "https://www.instagram.com/reel/DUVTGPsE49X/" },
    { x: 1.0, views: 19132, date: "26 Feb", topic: "Your journey and backstory", line: "Consider this my receipts \ud83e\uddfe", url: "https://www.instagram.com/reel/DVNY-CQkzHI/" },
    { x: 1.0, views: 17771, date: "30 Dec 25", topic: "Your journey and backstory", line: "I owe everything to content.", url: "https://www.instagram.com/reel/DS4A2P5EzKl/" },
    { x: 0.9, views: 16271, date: "16 Mar", topic: "Your journey and backstory", line: "Bit of a vulnerable one for you today.", url: "https://www.instagram.com/reel/DV8M7FEE8Ug/" },
    { x: 0.8, views: 9712, date: "10 Sep", topic: "Your journey and backstory", line: "The person people saw me as vs who I thought I was", url: "https://www.instagram.com/reel/DdHpUNtBKEK/" },
    { x: 0.7, views: 7243, date: "22 Sep", topic: "Your journey and backstory", line: "Some backstory on my journey.", url: "https://www.instagram.com/reel/DdlvUuLBWU6/" },
    { x: 0.1, views: 799, date: "16 Oct", topic: "Your journey and backstory", line: "You can do it too.", url: "https://www.instagram.com/reel/Deku0ZczKPa/" },
    { x: 0.0, views: 248, date: "16 Oct", topic: "Your journey and backstory", line: "You can do this too.", url: "https://www.instagram.com/reel/DekdOcmzg9Z/" },
  ],
  "Views vs revenue": [
    { x: 2.2, views: 23318, date: "20 Sep", topic: "Views vs revenue", line: "Views do NOT equal dollars\u2026", url: "https://www.instagram.com/reel/Ddg27iDhM_B/" },
    { x: 2.0, views: 28256, date: "15 Jul", topic: "Views vs revenue", line: "Comment \u201cBuild\u201d if you want to build a business, not just a following \ud83e\udd1d", url: "https://www.instagram.com/reel/DazhvB5zSb-/" },
    { x: 1.4, views: 16070, date: "18 Oct", topic: "Views vs revenue", line: "An uncomfortable truth you need to hear", url: "https://www.instagram.com/reel/Deo9KQmhNtZ/" },
    { x: 1.4, views: 12014, date: "3 Oct", topic: "Views vs revenue", line: "Less views sometimes = more money", url: "https://www.instagram.com/reel/DeDMMc-BWyP/" },
    { x: 1.3, views: 17897, date: "12 May", topic: "Views vs revenue", line: "Comment \u201c901\u201d and I\u2019ll send you the full YT video \u2705", url: "https://www.instagram.com/reel/DYPEQo3zDGv/" },
    { x: 1.1, views: 19002, date: "12 Apr", topic: "Views vs revenue", line: "Are we making money here? Or just making sh*t for the sake of making sh*t", url: "https://www.instagram.com/reel/DXBvs9_Ewqv/" },
    { x: 0.9, views: 14268, date: "20 May", topic: "Views vs revenue", line: "I ran a free masterclass on building a brand people beg to buy from, if you want the replay, comment \u201cBUYER\u201d down bel...", url: "https://www.instagram.com/reel/DYjscx1TkWh/" },
    { x: 0.7, views: 10319, date: "14 May", topic: "Views vs revenue", line: "Viewership doesn\u2019t build personal brands.", url: "https://www.instagram.com/reel/DYUQz7WTRkU/" },
    { x: 0.7, views: 6946, date: "13 Nov", topic: "Views vs revenue", line: "Comment \u201cBuild\u201d to join Time to Build \ud83e\udee1", url: "https://www.instagram.com/reel/DfsAta2h6rr/" },
    { x: 0.2, views: 1724, date: "13 Oct", topic: "Views vs revenue", line: "Comment \u201cBuild\u201d if you want my help building a business that doesn\u2019t rely on massive views \ud83e\udee1", url: "https://www.instagram.com/reel/DedAVs5Tnmi/" },
  ],
};

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const TABS = [
  { id: 'youtube', label: 'YouTube' },
  { id: 'shortform', label: 'Short form' },
  { id: 'data', label: 'Your data' },
  { id: 'steps', label: 'Steps' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'vsl', label: 'VSL' },
  { id: 'trojan-horse', label: 'Trojan Horse VSL' },
  { id: 'positioning', label: 'Positioning' },
  { id: 'prompts', label: 'Prompts' },
];

/* ---------------- The Trojan Horse video. Sean's outline, kept word for word (2 Jan 2027).
   A nested list is the lines that sit under the line before it. ---------------- */

type Line = string | string[];
const TROJAN: { n?: string; title: string; lines: Line[] }[] = [
  {
    n: '1',
    title: 'Intro',
    lines: [
      "Who you're talking to",
      'Relatable credibility',
      "What they'll know by the end",
      "Who else you're about to show them",
      "Hint that you'll give benchmarking data at the end",
    ],
  },
  {
    n: '2',
    title: 'The enemy (quick)',
    lines: ['What does everyone keep telling them to do?', 'Why is it wrong?', 'How do you take the blame off them?'],
  },
  {
    n: '3',
    title: 'The stages',
    lines: [
      'Name each stage, with an indicative band (revenue, ad spend per day, whatever fits)',
      'How it feels at that stage',
      'What everyone tells you to do there',
      "What's actually true",
      'Where you were at that stage',
    ],
  },
  {
    title: 'Midroll (30 sec, about 20% in)',
    lines: ['Interrupt yourself', 'Mention the link once', 'Straight back to it'],
  },
  {
    n: '4',
    title: 'The core problems',
    lines: ['Name the three problems', 'The order you fix them in', 'Why that order'],
  },
  {
    n: '5',
    title: 'For each problem',
    lines: [
      'What people think the problem is',
      'What the problem actually is',
      'Why it matters',
      'A client who fixed it, and a detail about them the ICP relates to',
      'The 2 to 3 things they did, framed as a lesson',
      'Where they are now',
      'Score yourself, three options:',
      [
        "Good (tick). I know my numbers and I'm getting as many X as I want.",
        'Could be better (dash). I know it could be better.',
        "No clue (?). I've never done this before / I've not got a clue.",
      ],
      'One line to sum it up',
      'One line that leads into the next problem',
      "Prep only, not said here: the benchmark you'll reveal at the end",
    ],
  },
  {
    n: '6',
    title: 'Close (3 min)',
    lines: [
      'Count your ticks, dashes and no clues',
      'Reveal the benchmarks',
      'Reveal their constraint: the problem with the worst score, earliest in the order',
      "The offer: what it is, who it's for, who it's not for",
      "What they still get if it's a no",
      'What to click, and what happens after',
    ],
  },
];

/* ---------------- Prompts. Sean's pasted text, kept word for word (5 Dec). Add more to the list and each gets its own copy button. ---------------- */

const PROMPTS: { title: string; text: string }[] = [
  {
    title: 'Content data pull',
    text: `Run the content data pull for (name), Instagram @(handle).

I want true data on views, topic and hook across all the pieces of content they've put out over the past 365 days. Topic is very important. Don't use all the tokens on every single thing. Pull it once to a CSV with a subagent, then work off the aggregate patterns.

1. Pull. Add the handle to the Sandcastles watchlist and pull every post from the past 365 days with search_my_videos. Keep views, likes, comments, date, caption, format, hook category and the link.

2. Tag. Read the captions and build 7 to 10 topics for this person, each with 2 to 5 subtopics. Topics are what the post is about, specific enough to make more of. Every post gets one topic and one subtopic. Keep "Personal life and BTS" as the catch all.

3. Baseline. Score every post against a rolling baseline, the median views of the 15 posts before it and the 15 after it. Don't use the yearly median.

4. Rank. Rank the topics by hit rate, the share of a topic's posts at 2 x or more above baseline. Give me the top 7 topics that are absolutely cranking the most, with post count, hit rate and the subtopics under each.

5. Hooks and angles. For each of the top 7 topics, a table of the top 5 performers with the specific hook, the specific angle, views, x above baseline, date and link. Use the spoken hook where Sandcastles already has it. Where it doesn't, spend up to (number) analyze_video credits, one per video. Past that, use the caption and mark it.

6. Tiers. List every post at 10 x, 5 x, 3 x and 1.5 x above baseline with topic, hook, views, date and link. Then a separate list from 90 days and older of the highest performers that are 3 x above baseline.

7. Put it in a Notion doc as a private draft, tables first, and send me the link.

Sandcastles only has views, likes and comments. Shares, saves and sales aren't in it, so say that plainly and don't estimate them. If I've attached their Insights export, rank topics by shares per reach and use watch time to judge the hooks.`,
  },
];

function PromptCard({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-7 shadow-[0_1px_0_rgba(255,255,255,0.04)_inset]">
      <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-zinc-800">
        <p className="font-display text-xl font-extrabold text-white">{title}</p>
        <button
          type="button"
          onClick={copy}
          className="inline-flex flex-shrink-0 items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/60 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:border-blue-500/50 hover:bg-blue-500/10"
        >
          {copied ? <Check className="w-4 h-4 text-blue-400" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words font-mono text-[0.875rem] leading-relaxed text-zinc-300">{text}</pre>
    </div>
  );
}

export default function TomPlan() {
  const ids = TABS.map((t) => t.id);
  const fromHash = () => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return ids.includes(h) ? h : 'youtube';
  };
  const [tab, setTab] = React.useState<string>(fromHash);
  React.useEffect(() => {
    const on = () => setTab(fromHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const barRef = React.useRef<HTMLDivElement>(null);
  const [floating, setFloating] = React.useState(false);
  React.useEffect(() => {
    const on = () => {
      const el = barRef.current;
      setFloating(!!el && el.getBoundingClientRect().bottom < 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const [target, setTarget] = React.useState<string | null>(null);
  React.useEffect(() => {
    if (!target) return;
    const el = document.getElementById(target);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
    setTarget(null);
  }, [target, tab]);
  const goTo = (id: string, anchor: string) => {
    setTab(id);
    window.history.replaceState(null, '', `#${id}`);
    setTarget(anchor);
  };
  const change = (id: string) => {
    setTab(id);
    window.history.replaceState(null, '', `#${id}`);
    const el = barRef.current;
    if (el && el.getBoundingClientRect().top < 0) window.scrollTo({ top: el.offsetTop });
  };

  return (
    <PasswordGate storageKey="tom-unlocked">
    <div className="min-h-screen bg-base">
      <SEO title="Tom - Brand, content & positioning" description="Brand, content & positioning plan." path="/tom" noIndex />
      <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

      {/* HERO */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="accent-line mb-8" />
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">For Tom</p>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.08] mb-2">
              Brand, content
              <br />
              <span className="text-zinc-500">&amp; positioning.</span>
            </h1>
          </Section>
        </div>
      </section>


      <div ref={barRef} className="border-y border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-5 pb-4 -mb-10">
          <Tabs tabs={TABS} active={tab} onChange={change} />
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 right-0 z-[70] border-b border-zinc-800 bg-base/95 backdrop-blur-md transition-transform duration-300 ${
          floating ? 'translate-y-0' : '-translate-y-full'
        }`}
        aria-hidden={!floating}
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-3 pb-1 -mb-8 overflow-x-auto">
          <Tabs tabs={TABS} active={tab} onChange={change} />
        </div>
      </div>

      {tab === 'youtube' && (
        <>
          {/* YOUTUBE */}
          <Wrap>
            <Kicker>YouTube</Kicker>
            <H2 className="mb-8">Simplicity is key.</H2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
              {['2 x Podcasts per month', '2 x Client breakdowns / Masterclasses per month'].map((t) => (
                <div key={t} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-7">
                  <p className="font-display text-2xl md:text-[1.7rem] font-extrabold text-white leading-tight">{t}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-14">
              {[['Week 1', 'Masterclass'], ['Week 2', 'Podcast'], ['Week 3', 'Client breakdown'], ['Week 4', 'Podcast']].map(([w, t]) => (
                <div key={w} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 md:p-6">
                  <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-3">{w}</p>
                  <p className="font-display text-xl font-extrabold text-white leading-tight">{t}</p>
                </div>
              ))}
            </div>

            <p className="font-display text-2xl md:text-3xl font-extrabold text-white mb-6">Work required per format:</p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <Card title="For each podcast">
                <List items={['1 x core purpose', '1 x specific topic', "1 x named person you're speaking to", '1 x specific belief that you want to shift']} />
              </Card>
              <Card title="For each Masterclass">
                <List numbered items={['Current circumstance / frustration', "What they've been told", "Why it's wrong", 'What they need to do instead']} />
              </Card>
              <Card title="For each Client breakdown">
                <List items={['Specific frustration', 'Specific aspiration']} />
              </Card>
            </div>
          </Wrap>

        </>
      )}
      {tab === 'shortform' && (
        <>
          {/* SHORT FORM */}
          <Wrap>
            <Kicker>Short form</Kicker>
            <H2 className="mb-6">One week scripted. One week structured.</H2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
              <Card title="One week scripted">
                <P>Time in curating and crafting.</P>
              </Card>
              <Card title="One week structured">
                <P>Time capturing.</P>
              </Card>
            </div>

            <H3>Use data</H3>
            <P className="mb-6">Pull best performing topics specifically from content which has performed above baseline.</P>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-16">
              {([['10', 'Repurpose first', 5], ['5', 'Repurpose second', 10], ['3', 'Repurpose third', 6], ['1.5', '', 90]] as [string, string, number][]).map(([x, act, n]) => (
                <div key={x} className={`rounded-2xl border p-5 md:p-6 flex flex-col ${act ? 'border-zinc-800 bg-zinc-900/60' : 'border-zinc-800/60 bg-transparent'}`}>
                  <p className={`font-display text-4xl md:text-5xl font-extrabold tracking-[-0.03em] leading-none ${act ? 'text-white' : 'text-zinc-500'}`}>
                    {x}<span className="text-blue-400">x</span>
                  </p>
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mt-3">above baseline</p>
                  <p className={`font-display text-base md:text-lg font-extrabold mt-5 min-h-[1.75rem] whitespace-nowrap ${act ? 'text-blue-400' : 'text-zinc-600'}`}>{act || '\u00a0'}</p>
                  <div className="mt-auto pt-4 border-t border-zinc-800">
                    {act ? (
                      <button type="button" onClick={() => change('data')} className="text-sm text-zinc-300 hover:text-white text-left">
                        <span className="font-semibold text-white">{n}</span> of your posts <span className="text-blue-400">&rarr;</span>
                      </button>
                    ) : (
                      <p className="text-sm text-zinc-500"><span className="font-semibold text-zinc-300">{n}</span> of your posts</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <H3>Anything above a 3 x - Repurpose as a testing ground</H3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {[
                ['Hook', 'Take the hook structure and try it again with a different topic.'],
                ['Topic', 'Take the topic and try it again with a different hook.'],
                ['Angle', 'Take the angle and try it with a different format (Story, belief, teach, demonstrate).'],
              ].map(([k, t], i) => (
                <div key={k} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-display text-sm font-extrabold text-blue-400">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">{k}</span>
                  </div>
                  <p className="text-zinc-200 text-[1rem] leading-relaxed">{t}</p>
                </div>
              ))}
            </div>
          </Wrap>

        </>
      )}
      {tab === 'data' && (
        <>
          {/* DATA */}
          <Wrap>
            <Kicker>Your data</Kicker>
            <H2 className="mb-4">Your posts above 3 x.</H2>
            <P className="mb-10 text-zinc-500 text-sm">
              481 Instagram posts, 2 Dec 2025 to 30 Nov 2026. Each post is measured against the 30 posts around it, so a quiet month or a big month doesn't skew it.
            </P>

            <div className="space-y-12">
              {TIERS.map((tier) => (
                <div key={tier.label}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{tier.label}</h3>
                    <span className="text-sm font-medium text-blue-400">{tier.action} - {tier.count} posts</span>
                  </div>
                  <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                    {tier.posts.map((p) => (
                      <a
                        key={p.url}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.03] transition-colors"
                      >
                        <span className="font-display text-lg font-extrabold text-white w-14 flex-shrink-0">{p.x.toFixed(1)}x</span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-zinc-200 leading-snug">"{p.line}"</span>
                          <span className="block text-xs text-zinc-500 mt-1">
                            {p.topic} - {p.views.toLocaleString('en-AU')} views - {p.date}
                          </span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 mt-1 flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Wrap>

          <div className="gradient-line" />
          {/* BY TOPIC */}
          <Wrap>
            <Kicker>By topic</Kicker>
            <H2 className="mb-10">Your core topics.</H2>
            <div className="space-y-12">
              {TOPICS.map(([t, n, h]) => (
                <div key={t} id={`topic-${slug(t)}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{t}</h3>
                    <span className="text-sm font-medium text-blue-400">{n} posts - {h} above 2 x</span>
                  </div>
                  <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                    {(TOPIC_POSTS[t] || []).map((p) => (
                      <a
                        key={p.url}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.03] transition-colors"
                      >
                        <span className={`font-display text-lg font-extrabold w-14 flex-shrink-0 ${p.x >= 2 ? 'text-white' : 'text-zinc-600'}`}>{p.x.toFixed(1)}x</span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-zinc-200 leading-snug">"{p.line}"</span>
                          <span className="block text-xs text-zinc-500 mt-1">
                            {p.views.toLocaleString('en-AU')} views - {p.date}
                          </span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 mt-1 flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Wrap>

        </>
      )}
      {tab === 'steps' && (
        <>
          {/* STEPS */}
          <Wrap>
            <Kicker>Steps</Kicker>
            <H2 className="mb-10">Step 1 to 5.</H2>

            <div className="space-y-12">
              <div>
                <H3 n="01">Pull core topics that have proven to perform.</H3>
                <P className="mb-5">Your topics with the most posts above 2 x. Click one to see its posts.</P>
                <div className="rounded-2xl border border-white/10 overflow-hidden">
                  <table className="w-full text-left text-[0.95rem]">
                    <thead className="bg-white/[0.03] text-zinc-500 text-xs uppercase tracking-widest">
                      <tr>
                        <th className="px-5 py-3 font-medium">Topic</th>
                        <th className="px-5 py-3 font-medium text-right">Posts</th>
                        <th className="px-5 py-3 font-medium text-right">Above 2 x</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-zinc-300">
                      {TOPICS.map(([t, n, h]) => (
                        <tr key={t} onClick={() => goTo('data', `topic-${slug(t)}`)} className="cursor-pointer hover:bg-white/[0.03] transition-colors">
                          <td className="px-5 py-3 text-white font-medium">
                            <span className="inline-flex items-center gap-2">{t}<ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" /></span>
                          </td>
                          <td className="px-5 py-3 text-right">{n}</td>
                          <td className="px-5 py-3 text-right font-semibold text-blue-400">{h}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <H3 n="02">Select 3-4 core buckets which are of interest.</H3>
              </div>

              <div>
                <H3 n="03">List the sub-topics inside each bucket.</H3>
                <P>This doesn't mean you can't steer outside of them, but they become your guard rails.</P>
              </div>

              <div>
                <H3 n="04">Allocate weeks to types of content.</H3>
                <div className="space-y-4">
                  <Card title="Two script (High effort + high leverage)">
                    <P>This will likely be <button type="button" onClick={() => goTo('frameworks', 'fw-signature-series')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">signature series</button> / <button type="button" onClick={() => goTo('frameworks', 'fw-teach')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">Teach</button></P>
                  </Card>
                  <Card title="Two structure (Hook + dot points)">
                    <P>This will likely be <button type="button" onClick={() => goTo('frameworks', 'fw-story')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">story</button> / <button type="button" onClick={() => goTo('frameworks', 'fw-belief')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">belief</button></P>
                  </Card>
                </div>
              </div>

              <div>
                <H3 n="05">Select core environments.</H3>
                <P className="mb-6">
                  These can change, and they don't need to be set, they simply give you a foundation to come back to. The point is we just want to ensure differentiation between environments to reduce creative fatigue.
                </P>
                <p className="text-sm text-zinc-500 mb-3">This could be:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[['Belief', 'Outdoors (These can be phone)'], ['Story', 'Loungeroom (These can be phone)'], ['Teach', 'Office'], ['Signature series', 'Separate area in house']].map(([a, b]) => (
                    <button
                      type="button"
                      key={a}
                      onClick={() => goTo('frameworks', `fw-${slug(a)}`)}
                      className="text-left rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:bg-white/[0.05] hover:border-white/20 transition-colors"
                    >
                      <p className="font-display text-lg font-extrabold text-white mb-1 flex items-center justify-between">{a}<ArrowUpRight className="w-4 h-4 text-zinc-500" /></p>
                      <p className="text-zinc-400 text-sm">{b}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Wrap>

        </>
      )}
      {tab === 'frameworks' && (
        <>
          {/* FRAMEWORKS */}
          <Wrap>
            <Kicker>Step 6</Kicker>
            <H2 className="mb-10">Frameworks.</H2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div id="fw-signature-series"><Card title="Signature series (Repeatable)">
                <List
                  numbered
                  items={['Hit a core frustration / common enemy', "Take common belief > why it's wrong", 'What to do instead (Validate)', 'Unique mechanism', 'Steps']}
                />
              </Card></div>
              <div id="fw-belief"><Card title="Belief">
                <List
                  numbered
                  items={[
                    'Frustration / Aspiration',
                    <>Current belief<span className="block text-zinc-500 text-sm mt-1">Cost</span></>,
                    <>New belief<span className="block text-zinc-500 text-sm mt-1">Benefit</span></>,
                    'Reinforcer (Analogy, story, real world example, metaphor, case study, data)',
                  ]}
                />
              </Card></div>
              <div id="fw-story"><Card title="Story">
                <List numbered items={['Hook', 'Circumstance', 'Tension / conflict', 'Stakes / cost', 'Moment / realisation', 'Lesson', 'Payoff']} />
              </Card></div>
              <div id="fw-teach"><Card title="Teach">
                <List
                  numbered
                  items={[
                    'Hook (Open loop)',
                    "Explain (Expand with context - why you're qualified)",
                    'Illustrate (Metaphor, story, analogy, historic example, a vs b, draw, show, visual, data, this vs that)',
                    <>
                      Teach (What to do with the information)
                      <span className="block text-zinc-500 text-sm mt-2">Option 1: Include a mechanism and named steps</span>
                      <span className="block text-zinc-500 text-sm">Option 2: Listicle</span>
                      <span className="block text-zinc-500 text-sm">Option 3: Principle</span>
                    </>,
                  ]}
                />
              </Card></div>
            </div>
          </Wrap>

          <div className="gradient-line" />
          {/* EXERCISES */}
          <Wrap>
            <Kicker>Helpful exercises</Kicker>
            <H2 className="mb-8">Buying beliefs.</H2>
            <List
              numbered
              items={['Current beliefs the audience holds', 'Required beliefs to make a purchase', 'Reinforcer (Case study, story, data, example)']}
            />
          </Wrap>

        </>
      )}
      {tab === 'vsl' && (
        <>
          {/* VSL */}
          <Wrap>
            <Kicker>VSL</Kicker>
            <H2 className="mb-10">Pre-purchase VSL</H2>
            <div className="space-y-8">
              {[
                  ["Hook", "Hook them straight away, or the retention graph falls off a cliff. Tax example: CPAs and bookkeepers aren't what you need to lower your tax, a tax strategist is."],
                  ["Credibility", "Who you are, and why you're the person to help with the thing you just hooked them on. Show the proof if you've got it, he pulls up his Stripe on camera. Keep it short, then get straight past it."],
                  ["Big picture", "Sell them on the big picture. Something that feels like a third party fact everyone agrees with, a hidden fact they didn't know, so they go 'wow, that actually makes sense'. Tax example: the government taxes you less when your money goes where they want it to go, like charity, energy, real estate."],
                  ["How you help", "How you get them the help to actually take part in that big picture. Tax example: we look at this year and past years, every asset you've got or want to get, and find the legal loopholes."],
                  ["Reasons and justifications", "Turn them into a salesperson. Give them one liners they can take home to their wife or their business partner and win the argument with. Build them off the big picture, and skip the common ones everyone's heard. Tax example: you owe the IRS a million, put that million into tax strategies instead, and it goes into your net worth with some cash flow."],
                  ["Urgency", "Real urgency reasons, pulled from the real world the same way as the big picture. Tax example: the tax code changes with elections, the loopholes there now might be gone next year. Golf cart example: if it's in stock it ships in days, custom takes 6 to 12 weeks, plus customs delays."],
                  ["Who it's for", "Describe the ideal client, then who you don't want. A bit of qualifying for the people who stay to the end."],
                  ["CTA", "One final action. Tell them to take it."],
                ].map(([t, d], i) => (
                <div key={t}>
                  <H3 n={String(i + 1).padStart(2, '0')}>{t}</H3>
                  <P>{d}</P>
                </div>
              ))}
            </div>
          </Wrap>

        </>
      )}
      {tab === 'trojan-horse' && (
        <>
          {/* TROJAN HORSE VSL */}
          <Wrap>
            <Kicker>The Trojan Horse video</Kicker>
            <H2 className="mb-3">Build your Trojan Horse video.</H2>
            <P className="mb-10">
              Reference.{' '}
              <a
                href="https://www.youtube.com/watch?v=LZadyJ0_N9g&t=54s"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 decoration-zinc-600 hover:decoration-white"
              >
                If I Wanted to Make $1M as a Fitness Coach Again, I'd Do This
              </a>{' '}
              - Rhys Livingstone's Trojan Horse video.
            </P>
            <div className="space-y-10">
              {TROJAN.map((s) => (
                <div key={s.title}>
                  <H3 n={s.n && s.n.padStart(2, '0')}>{s.title}</H3>
                  <div className="space-y-2.5">
                    {s.lines.map((l, i) =>
                      Array.isArray(l) ? (
                        <div key={i} className="pl-8">
                          <List items={l} />
                        </div>
                      ) : (
                        <List key={i} items={[l]} />
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Wrap>

        </>
      )}
      {tab === 'positioning' && (
        <>
          {/* POSITIONING */}
          <Wrap>
            <Kicker>Positioning</Kicker>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
              <Card title="Category">
                <p className="font-display text-xl font-extrabold text-white mb-2">Paid To Teach</p>
                <P>Become the obvious solution to one valuable problem.</P>
              </Card>
              <Card title="Idea">
                <p className="font-display text-xl font-extrabold text-white mb-2">The One Problem Business Model</p>
                <P>(Not sold on the name) but the idea is own a problem.</P>
              </Card>
              <Card title="Mechanism">
                <p className="font-display text-xl font-extrabold text-white mb-2">The 100</p>
                <P>One problem. One offer. 100 customers (Maybe in under 100 days)</P>
              </Card>
            </div>
            <List
              numbered
              items={[
                'Choose one specific problem.',
                'Create one offer that solves it.',
                'Use content to attract people with that problem.',
                'Sell and deliver the offer repeatedly.',
                'Reach 100 customers.',
                'Use what those customers teach you to improve and expand.',
              ]}
            />
          </Wrap>

          <div className="gradient-line" />
          <Wrap>
            <Kicker>Core line</Kicker>
            <H2 className="mb-12">You don't need a bigger audience. You need one problem, one offer, and your first 100 customers.</H2>
            <div className="space-y-10">
              <div>
                <H3 n="01">Old way</H3>
                <P>Grow a big audience first, go viral, then build 1000 products and hope something eventually sells. (Your story fits into this)</P>
              </div>
              <div>
                <H3 n="02">New way</H3>
                <P>Choose one valuable problem, create one clear offer and build the core business to solve it repeatedly.</P>
              </div>
              <div>
                <H3 n="03">Enemy</H3>
                <P>The content trap. 10 posts per day just to get burned out and hate the things you've always loved.</P>
              </div>
              <div>
                <H3 n="04">Core mechanism</H3>
                <P className="mb-4">One problem &gt; one offer &gt; 100 customers. Reverse engineer the model based on their dream outcome.</P>
                <P className="mb-4">You together pick the goal, then reverse engineer what they need for 100 customers to get them there. With our Paid To Teach content model you'll attract people with the exact problem you solve, sell the offer, deliver the result, and improve it through repetition.</P>
                <P>Content has one job: attract people with the exact problem your offer solves.</P>
              </div>
              <div>
                <H3 n="05">Core metaphor / story</H3>
                <P className="mb-4 text-zinc-500">(Build this as you wish just use this quick example as reference)</P>
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-7 space-y-4">
                  <P>Think of building your business like building a home.</P>
                  <P>Often people build the entire house so it looks impressive from the outside. Unknowingly, I did the exact same thing - I built a personal brand, grew a large audience, and created multiple offers.</P>
                  <P>From the outside, it looked like a solid business, But every month I had to start again from scratch and hope the algorithm didn't shit the bed. I tried to create a new offer every week, on systems that weren't connected and growth turned me into a full time creator for 50 hours per week</P>
                  <P>Finally I broke. Which was when I realised I needed a better foundation. I needed to build it one brick at a time. Which is why we now run the one problem business model. So if I started again now - this is what I'd do.</P>
                  <P>I'd start with one painful problem. Build one offer around it. Sell it, deliver it, and prove it works.</P>
                  <P>Then build on top of what is proven.</P>
                  <P>That is how I went from being a creator, to a business owner.</P>
                  <P>With something that didn't just look good from the outside but a business that was built by design to serve one clear person.</P>
                </div>
              </div>
              <div>
                <H3 n="06">Consequence</H3>
                <P>Or - if you do not own one valuable problem, your audience - content and offers will keep resetting around whatever the algorithm rewards next.</P>
              </div>
              <div>
                <H3 n="07">Identity shift</H3>
                <P>From scattered creator to owner of a one problem business owner. Aka - 'I have a one problem business' / I am 'paid to teach'</P>
              </div>
              <div>
                <H3 n="08">Proof</H3>
                <P className="mb-4">Show evidence and point to authorities. Biggest creators in the world. "This is what everybody misses" Create Youtube videos explicitly to shift the beliefs of what everyone's missing from the biggest businesses in the world and borrow their authority. Case study up.</P>
                <P className="mb-6">Option - use Taki as an example and pair as friend.</P>
                <p className="text-sm font-semibold text-zinc-300 uppercase tracking-widest mb-4">Objection breakers</p>
                <List
                  items={[
                    'Do your maths live and tie into outcome',
                    'Show supply/demand as to why we only want 100',
                    'Positioning (this vs that benefits with examples everyone knows)',
                    'Delivery simplicity (Lifestyle benefits)',
                    'Pricing (Why it works + math)',
                    'Objections (map all objections into core beliefs)',
                    'Craft Testimonials around the one big idea',
                    "Repeatability - it's bottomless. Reinforcers of your big idea are everywhere. You just have to own it.",
                  ]}
                />
                <P className="mt-6">Current students are just plucked to become proof of people turning specific expertise into paid offers, workshops, cohorts, and products.</P>
              </div>
              <div>
                <H3 n="09">Language</H3>
                <List
                  items={[
                    "'What's your one problem?'",
                    "'How many customers you at?'",
                    "'Get to 100'",
                    "'All you need is 100'",
                    "'One problem. One offer. 100 customers'",
                  ]}
                />
              </div>
              <div>
                <H3 n="10">Immediate action</H3>
                <P>Choose one problem, write one offer, and sell it to the first 10 customers before creating anything else.</P>
              </div>
            </div>
          </Wrap>

        </>
      )}

      {tab === 'prompts' && (
        <>
          {/* PROMPTS */}
          <Wrap>
            <Kicker>Prompts</Kicker>
            <div className="space-y-8">
              {PROMPTS.map((p) => (
                <PromptCard key={p.title} title={p.title} text={p.text} />
              ))}
            </div>
          </Wrap>
        </>
      )}

      <div className="gradient-line" />
      <Footer />
    </div>
    </PasswordGate>
  );
}
