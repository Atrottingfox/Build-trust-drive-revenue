import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Tabs } from '../components/undeniable/Bits';
import PasswordGate from '../components/PasswordGate';

/* Dain Walker (@dainwalker). Content data page, same shape as the /tom "Your data" tab.
   Sean, 16 Dec 2026: own URL so /dain (Rivyl Operator Intensive proposal) stays untouched.
   Same gate as /dain (storageKey dain-unlocked), so one password opens both.
   Source: Sandcastles. Sean, 17 Dec: no podcast clips, they're all boosted. 55 Agency Podcast
   clips and 1 guest spot removed, 139 solo and personal posts left (Jan 2025 to Sep 2026).
   Baseline = median of his previous 30 non podcast posts. Built from ~/Desktop/Bottleneck Analysis/builder/dain_tsx.py. */

function Wrap({ children }: { children: React.ReactNode }) {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">{children}</div>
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

function P({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-zinc-400 text-[1rem] leading-relaxed ${className}`}>{children}</p>;
}

type Post = { x: number; views: number; date: string; topic: string; fmt: string; line: string; url: string };

const TIERS: { label: string; action: string; count: number; posts: Post[] }[] = [
 {
  "label": "10 x above baseline",
  "action": "Repurpose first",
  "count": 2,
  "posts": [
   {
    "x": 29.9,
    "views": 343297,
    "date": "18 Apr 25",
    "topic": "What a brand actually is",
    "fmt": "Solo",
    "line": "Branding, marketing, and sales aren’t just separate departments—they’re symbiotic.",
    "url": "https://www.instagram.com/reel/DIlJgm_zH_Y/"
   },
   {
    "x": 11.4,
    "views": 167768,
    "date": "17 Mar 25",
    "topic": "Authenticity, character and cringe",
    "fmt": "Solo",
    "line": "Authenticity is a starting point, not the destination.",
    "url": "https://www.instagram.com/reel/DHS8vI5zSUn/"
   }
  ]
 },
 {
  "label": "5 x above baseline",
  "action": "Repurpose second",
  "count": 10,
  "posts": [
   {
    "x": 7.3,
    "views": 163480,
    "date": "16 Jan 25",
    "topic": "Differentiation and standing out",
    "fmt": "Solo",
    "line": "It’s time to cut through the noise and find your X-factor.",
    "url": "https://www.instagram.com/reel/DE4QWCOzRUE/"
   },
   {
    "x": 7.1,
    "views": 91437,
    "date": "28 Mar 25",
    "topic": "Authority levels and status",
    "fmt": "Solo",
    "line": "Nobody cares how good you are, until you give them a reason to.",
    "url": "https://www.instagram.com/reel/DHwjkn1TsaK/"
   },
   {
    "x": 7.0,
    "views": 70067,
    "date": "17 Jun 25",
    "topic": "Differentiation and standing out",
    "fmt": "Solo",
    "line": "Most companies think they’re the rock - Stable.",
    "url": "https://www.instagram.com/reel/DK_uViOTNI9/"
   },
   {
    "x": 6.5,
    "views": 54380,
    "date": "27 Mar 26",
    "topic": "Organic content over ads",
    "fmt": "Solo",
    "line": "Most founders are still playing a game that stopped working years ago.",
    "url": "https://www.instagram.com/reel/DWYL98Aj2gf/"
   },
   {
    "x": 5.8,
    "views": 69790,
    "date": "6 Apr 25",
    "topic": "Pricing maths",
    "fmt": "Solo",
    "line": "The Million Dollar Math shows you’ve got different price points to hit your goals.",
    "url": "https://www.instagram.com/reel/DIGSwbYz2xy/"
   },
   {
    "x": 5.8,
    "views": 144790,
    "date": "29 Jan 25",
    "topic": "Content formats and habits",
    "fmt": "Solo",
    "line": "Creating content is way easier than you think.",
    "url": "https://www.instagram.com/reel/DFbLPQLzqDW/"
   },
   {
    "x": 5.6,
    "views": 62406,
    "date": "7 May 25",
    "topic": "Ownership, ambition and excuses",
    "fmt": "Solo",
    "line": "It doesn’t matter where you started, it only matters where you’re going.",
    "url": "https://www.instagram.com/reel/DJVz79vzqeK/"
   },
   {
    "x": 5.4,
    "views": 44992,
    "date": "8 May 26",
    "topic": "Speaking and events",
    "fmt": "Personal and promo",
    "line": "Scan it for my personal branding masterclass, goes live Monday",
    "url": "https://www.instagram.com/reel/DYE6Rk2tJLK/"
   },
   {
    "x": 5.3,
    "views": 52570,
    "date": "12 Jun 25",
    "topic": "Content formats and habits",
    "fmt": "Solo",
    "line": "If you are stuck with content growth I would seriously recommend you to do The 1-3-1 Challenge: One post, three stories,...",
    "url": "https://www.instagram.com/reel/DKy4AtvzqvT/"
   },
   {
    "x": 5.2,
    "views": 143854,
    "date": "25 Feb 25",
    "topic": "Differentiation and standing out",
    "fmt": "Solo",
    "line": "Being 20% better won’t cut it.",
    "url": "https://www.instagram.com/reel/DGgpoMHTCVf/"
   }
  ]
 },
 {
  "label": "3 x above baseline",
  "action": "Repurpose third",
  "count": 7,
  "posts": [
   {
    "x": 4.6,
    "views": 101756,
    "date": "17 Jan 25",
    "topic": "What a brand actually is",
    "fmt": "Solo",
    "line": "Your brand is a complex system of layers that must be considered and carefully crafted.",
    "url": "https://www.instagram.com/reel/DE61MCyz6oR/"
   },
   {
    "x": 4.2,
    "views": 41132,
    "date": "3 Jun 25",
    "topic": "What a brand actually is",
    "fmt": "Solo",
    "line": "My thoughts, what do you think?",
    "url": "https://www.instagram.com/reel/DKcF8y5ziV5/"
   },
   {
    "x": 4.1,
    "views": 98620,
    "date": "24 Jan 25",
    "topic": "Content formats and habits",
    "fmt": "Solo",
    "line": "Don’t just sell - captivate!",
    "url": "https://www.instagram.com/reel/DFNLSvQzymN/"
   },
   {
    "x": 4.0,
    "views": 55725,
    "date": "24 Mar 25",
    "topic": "Content formats and habits",
    "fmt": "Solo",
    "line": "“Is your business being heard?",
    "url": "https://www.instagram.com/reel/DHmdQ8VzebK/"
   },
   {
    "x": 3.5,
    "views": 38217,
    "date": "6 May 25",
    "topic": "Ownership, ambition and excuses",
    "fmt": "Solo",
    "line": "When I started my company, I went on a consumption diet.",
    "url": "https://www.instagram.com/reel/DJTFnkhT2OU/"
   },
   {
    "x": 3.3,
    "views": 74508,
    "date": "15 Jan 25",
    "topic": "Stress testing the idea",
    "fmt": "Solo",
    "line": "Branding isn’t just slapping a logo on stuff; it’s stress-testing your ideas.",
    "url": "https://www.instagram.com/reel/DE1rft2zyn0/"
   },
   {
    "x": 3.2,
    "views": 28999,
    "date": "11 Sep 26",
    "topic": "Authenticity, character and cringe",
    "fmt": "Solo",
    "line": "The best way to dress for social media is dress as your own character, not what you think people want from you but how y...",
    "url": "https://www.instagram.com/reel/DdJE3WLt9OO/"
   }
  ]
 }
];

const TOPICS: [string, number, string][] = [
 [
  "Ownership, ambition and excuses",
  8,
  "38%"
 ],
 [
  "Differentiation and standing out",
  11,
  "36%"
 ],
 [
  "Organic content over ads",
  10,
  "10%"
 ],
 [
  "What a brand actually is",
  16,
  "25%"
 ],
 [
  "Content formats and habits",
  12,
  "33%"
 ],
 [
  "Brand clarity and communication",
  9,
  "0%"
 ],
 [
  "Authenticity, character and cringe",
  8,
  "25%"
 ]
];

const TOPIC_POSTS: Record<string, Post[]> = {
 "Ownership, ambition and excuses": [
  {
   "x": 5.6,
   "views": 62406,
   "date": "7 May 25",
   "topic": "Ownership, ambition and excuses",
   "fmt": "Solo",
   "line": "It doesn’t matter where you started, it only matters where you’re going.",
   "url": "https://www.instagram.com/reel/DJVz79vzqeK/"
  },
  {
   "x": 3.5,
   "views": 38217,
   "date": "6 May 25",
   "topic": "Ownership, ambition and excuses",
   "fmt": "Solo",
   "line": "When I started my company, I went on a consumption diet.",
   "url": "https://www.instagram.com/reel/DJTFnkhT2OU/"
  },
  {
   "x": 2.7,
   "views": 29417,
   "date": "10 May 25",
   "topic": "Ownership, ambition and excuses",
   "fmt": "Solo",
   "line": "I’ve never met anyone more successful than me tell me to do less.",
   "url": "https://www.instagram.com/reel/DJdyGOATxVJ/"
  },
  {
   "x": 1.9,
   "views": 18947,
   "date": "7 Jun 25",
   "topic": "Ownership, ambition and excuses",
   "fmt": "Solo",
   "line": "Most people are ruled by excuses.",
   "url": "https://www.instagram.com/reel/DKmBt72TcX2/"
  },
  {
   "x": 1.7,
   "views": 16791,
   "date": "21 Jun 25",
   "topic": "Ownership, ambition and excuses",
   "fmt": "Solo",
   "line": "You don’t need anything else….",
   "url": "https://www.instagram.com/reel/DLJlmglT_bM/"
  },
  {
   "x": 1.6,
   "views": 16233,
   "date": "14 Jun 25",
   "topic": "Ownership, ambition and excuses",
   "fmt": "Solo",
   "line": "Is your bullsh*t loud?",
   "url": "https://www.instagram.com/reel/DK30pHkzQps/"
  },
  {
   "x": 0.8,
   "views": 8775,
   "date": "2 May 25",
   "topic": "Ownership, ambition and excuses",
   "fmt": "Solo",
   "line": "There are two types of entrepreneurs - those who are obsessed with solving a problem, and those who are just in it for t...",
   "url": "https://www.instagram.com/reel/DJJ4YxXT-87/"
  },
  {
   "x": 0.3,
   "views": 7836,
   "date": "28 Feb 25",
   "topic": "Ownership, ambition and excuses",
   "fmt": "Solo",
   "line": "The moment you stop blaming others is the moment you take back control.",
   "url": "https://www.instagram.com/reel/DGmw1O5zPG6/"
  }
 ],
 "Differentiation and standing out": [
  {
   "x": 7.3,
   "views": 163480,
   "date": "16 Jan 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "It’s time to cut through the noise and find your X-factor.",
   "url": "https://www.instagram.com/reel/DE4QWCOzRUE/"
  },
  {
   "x": 7.0,
   "views": 70067,
   "date": "17 Jun 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "Most companies think they’re the rock - Stable.",
   "url": "https://www.instagram.com/reel/DK_uViOTNI9/"
  },
  {
   "x": 5.2,
   "views": 143854,
   "date": "25 Feb 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "Being 20% better won’t cut it.",
   "url": "https://www.instagram.com/reel/DGgpoMHTCVf/"
  },
  {
   "x": 2.4,
   "views": 24977,
   "date": "26 Jun 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "When scaling your business, you need laser focus.",
   "url": "https://www.instagram.com/reel/DLW5jt0zSa8/"
  },
  {
   "x": 1.7,
   "views": 17034,
   "date": "22 Jun 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "What’s seen all the time gets ignored.",
   "url": "https://www.instagram.com/reel/DLMnQLGz-Tz/"
  },
  {
   "x": 1.6,
   "views": 53098,
   "date": "18 Feb 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "Too many brands start with a logo and a cool name, but that’s not enough.",
   "url": "https://www.instagram.com/reel/DGNhGwLz-Dd/"
  },
  {
   "x": 1.2,
   "views": 14866,
   "date": "3 Apr 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "A common mistake in branding?",
   "url": "https://www.instagram.com/reel/DH-03FuTdlC/"
  },
  {
   "x": 1.0,
   "views": 8399,
   "date": "23 Sep 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "Whatever your industry, product or service… your goal as a brand should and must be to be “distinctive”.",
   "url": "https://www.instagram.com/reel/DO8XPBLkpJA/"
  },
  {
   "x": 1.0,
   "views": 9857,
   "date": "2 Aug 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "The biggest breakthroughs don’t come from looking at what exists.",
   "url": "https://www.instagram.com/reel/DM2Q_2qztHC/"
  },
  {
   "x": 0.7,
   "views": 20915,
   "date": "10 Feb 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "Branding isn’t about blending in—it’s about standing out.",
   "url": "https://www.instagram.com/reel/DF48wk2zVE8/"
  },
  {
   "x": 0.5,
   "views": 12902,
   "date": "24 Feb 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "Your expertise might be hurting you.",
   "url": "https://www.instagram.com/reel/DGc_9MNTZrC/"
  }
 ],
 "Organic content over ads": [
  {
   "x": 6.5,
   "views": 54380,
   "date": "27 Mar 26",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "Most founders are still playing a game that stopped working years ago.",
   "url": "https://www.instagram.com/reel/DWYL98Aj2gf/"
  },
  {
   "x": 1.9,
   "views": 42383,
   "date": "23 Jan 25",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "In today’s social media era, content reigns supreme as the key to capturing attention and converting viewers into valuab...",
   "url": "https://www.instagram.com/reel/DFKjrqpzfg-/"
  },
  {
   "x": 1.5,
   "views": 12963,
   "date": "15 Jun 26",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "67% of all message traffic on short format platforms are people asking for help.",
   "url": "https://www.instagram.com/reel/DZmhsW-t7G0/"
  },
  {
   "x": 1.3,
   "views": 14866,
   "date": "24 Apr 25",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "Every “product feature” post, every “limited time offer” tweet – it’s a missed opportunity to build something bigger.",
   "url": "https://www.instagram.com/reel/DI1A61Hzc5z/"
  },
  {
   "x": 1.2,
   "views": 13261,
   "date": "16 Apr 25",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "Lazy marketing is DEAD !",
   "url": "https://www.instagram.com/reel/DIhZLdUyvca/"
  },
  {
   "x": 1.1,
   "views": 10763,
   "date": "2 Jun 25",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "You don’t need a pitch when your content has already done the heavy lifting and closed the deal.",
   "url": "https://www.instagram.com/reel/DKZTCIOz6Hk/"
  },
  {
   "x": 0.9,
   "views": 8165,
   "date": "3 Sep 26",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "I often hear how ‘bad’ people want to succeed, yet they’re afraid to make content for their brand.",
   "url": "https://www.instagram.com/reel/Dc0jQTVNd2K/"
  },
  {
   "x": 0.9,
   "views": 10092,
   "date": "1 May 25",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "Ever feel like you’re pouring money into marketing and getting nothing back?",
   "url": "https://www.instagram.com/reel/DJH6L6NT-Fl/"
  },
  {
   "x": 0.8,
   "views": 6514,
   "date": "18 Jun 26",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "If anyone tells you Instagram’s for dancing & LinkedIn is for leads is full of sh*t, I’ve built my companies on this pla...",
   "url": "https://www.instagram.com/reel/DZthdD8NyQg/"
  },
  {
   "x": 0.6,
   "views": 20727,
   "date": "17 Feb 25",
   "topic": "Organic content over ads",
   "fmt": "Solo",
   "line": "Paid ads aren’t working like they used to.",
   "url": "https://www.instagram.com/reel/DGK9p3GzPZK/"
  }
 ],
 "What a brand actually is": [
  {
   "x": 29.9,
   "views": 343297,
   "date": "18 Apr 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Branding, marketing, and sales aren’t just separate departments—they’re symbiotic.",
   "url": "https://www.instagram.com/reel/DIlJgm_zH_Y/"
  },
  {
   "x": 4.6,
   "views": 101756,
   "date": "17 Jan 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Your brand is a complex system of layers that must be considered and carefully crafted.",
   "url": "https://www.instagram.com/reel/DE61MCyz6oR/"
  },
  {
   "x": 4.2,
   "views": 41132,
   "date": "3 Jun 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "My thoughts, what do you think?",
   "url": "https://www.instagram.com/reel/DKcF8y5ziV5/"
  },
  {
   "x": 2.8,
   "views": 32192,
   "date": "27 Apr 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Let’s rip up the rulebook.",
   "url": "https://www.instagram.com/reel/DI8Nt3XzDsY/"
  },
  {
   "x": 1.7,
   "views": 17382,
   "date": "19 Jun 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Your ad talks about the product.",
   "url": "https://www.instagram.com/reel/DLEyzYNzhop/"
  },
  {
   "x": 1.6,
   "views": 13286,
   "date": "1 Sep 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Have you noticed how performance marketing results have leaped off a cliff?",
   "url": "https://www.instagram.com/reel/DODhrrXktJj/"
  },
  {
   "x": 1.4,
   "views": 12132,
   "date": "2 Sep 26",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "I’ve worked with thousands of brands over almost a decade and almost every company has the same “values” what are your t...",
   "url": "https://www.instagram.com/reel/Dcx4QEONPQQ/"
  },
  {
   "x": 1.1,
   "views": 12185,
   "date": "22 Apr 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "You think branding is all about aesthetics?",
   "url": "https://www.instagram.com/reel/DIvjpf3TFj0/"
  },
  {
   "x": 1.1,
   "views": 10511,
   "date": "11 Jun 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "As business owners it should be your goal to build something people want to be part of.",
   "url": "https://www.instagram.com/reel/DKwMZvTuMhH/"
  },
  {
   "x": 1.0,
   "views": 8393,
   "date": "20 Oct 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Your brand design & identity systems walk into the room before anything else, what you say in your messaging is importan...",
   "url": "https://www.instagram.com/reel/DQB9rckEgKM/"
  },
  {
   "x": 1.0,
   "views": 10305,
   "date": "19 May 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "If your business is crossing the $1M mark, you’ve probably noticed: the game changes.",
   "url": "https://www.instagram.com/reel/DJ03TTDTrkf/"
  },
  {
   "x": 0.9,
   "views": 11216,
   "date": "7 Apr 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Where is branding even going?",
   "url": "https://www.instagram.com/reel/DIJORyTTqrU/"
  },
  {
   "x": 0.8,
   "views": 9326,
   "date": "5 May 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "At its heart, branding taps into our innate human desire for tribalism – the need to belong and identify with a group.",
   "url": "https://www.instagram.com/reel/DJRs1-Pzuw6/"
  },
  {
   "x": 0.8,
   "views": 7098,
   "date": "8 Sep 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Branding isn’t about logos.",
   "url": "https://www.instagram.com/reel/DOVsthmEqQm/"
  },
  {
   "x": 0.7,
   "views": 7562,
   "date": "7 Jul 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Most people confuse branding, marketing, and advertising.",
   "url": "https://www.instagram.com/reel/DLzEJU8TWUR/"
  },
  {
   "x": 0.7,
   "views": 7243,
   "date": "15 Jul 25",
   "topic": "What a brand actually is",
   "fmt": "Solo",
   "line": "Build all three Craft a solid fundamental strategy Execute it with clear communication Wrap it in a beautiful visual ide...",
   "url": "https://www.instagram.com/reel/DMISbPLz8sD/"
  }
 ],
 "Content formats and habits": [
  {
   "x": 5.8,
   "views": 144790,
   "date": "29 Jan 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "Creating content is way easier than you think.",
   "url": "https://www.instagram.com/reel/DFbLPQLzqDW/"
  },
  {
   "x": 5.3,
   "views": 52570,
   "date": "12 Jun 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "If you are stuck with content growth I would seriously recommend you to do The 1-3-1 Challenge: One post, three stories,...",
   "url": "https://www.instagram.com/reel/DKy4AtvzqvT/"
  },
  {
   "x": 4.1,
   "views": 98620,
   "date": "24 Jan 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "Don’t just sell - captivate!",
   "url": "https://www.instagram.com/reel/DFNLSvQzymN/"
  },
  {
   "x": 4.0,
   "views": 55725,
   "date": "24 Mar 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "“Is your business being heard?",
   "url": "https://www.instagram.com/reel/DHmdQ8VzebK/"
  },
  {
   "x": 1.7,
   "views": 14993,
   "date": "4 Sep 26",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "I see so many people who claim “they’re making content”, however they or their brands treat their social profile like an...",
   "url": "https://www.instagram.com/reel/Dc4h2DbyQg8/"
  },
  {
   "x": 1.3,
   "views": 11159,
   "date": "13 Aug 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "You’re either here to educate or entertain.",
   "url": "https://www.instagram.com/reel/DNSl8WITL93/"
  },
  {
   "x": 0.8,
   "views": 8675,
   "date": "4 Jul 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "Everyone’s obsessed with better gear, cleaner edits, and studio-grade production, but here’s the truth.",
   "url": "https://www.instagram.com/reel/DLro1T8zSqp/"
  },
  {
   "x": 0.8,
   "views": 9283,
   "date": "21 Apr 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "Using a book as a marketing tool is an often underutilised strategy and it’s something you don’t hear a lot about.",
   "url": "https://www.instagram.com/reel/DItTaE6TLCg/"
  },
  {
   "x": 0.8,
   "views": 9913,
   "date": "31 Mar 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "Ever wondered why top creators seem to be everywhere?",
   "url": "https://www.instagram.com/reel/DH2zzgJzD47/"
  },
  {
   "x": 0.7,
   "views": 6925,
   "date": "21 May 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "Most podcasts today miss the mark.",
   "url": "https://www.instagram.com/reel/DJ65bVqzdYV/"
  },
  {
   "x": 0.6,
   "views": 6358,
   "date": "7 May 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "Everyone’s obsessed with the end result, but they’re missing the key: the process.",
   "url": "https://www.instagram.com/reel/DJV9weVzPYy/"
  },
  {
   "x": 0.4,
   "views": 11953,
   "date": "26 Feb 25",
   "topic": "Content formats and habits",
   "fmt": "Solo",
   "line": "YouTube is an underrated goldmine for business owners.",
   "url": "https://www.instagram.com/reel/DGjLih-T0nn/"
  }
 ],
 "Brand clarity and communication": [
  {
   "x": 1.3,
   "views": 10371,
   "date": "22 Sep 25",
   "topic": "Brand clarity and communication",
   "fmt": "Solo",
   "line": "Five signs you need to rebrand!",
   "url": "https://www.instagram.com/reel/DO5zjWokvfl/"
  },
  {
   "x": 1.3,
   "views": 10769,
   "date": "4 Sep 25",
   "topic": "Brand clarity and communication",
   "fmt": "Solo",
   "line": "Branding is the art of communication for an individual or a company.",
   "url": "https://www.instagram.com/reel/DOLHkAbktNU/"
  },
  {
   "x": 1.1,
   "views": 9101,
   "date": "3 Sep 25",
   "topic": "Brand clarity and communication",
   "fmt": "Solo",
   "line": "Ever sent an email to someone with one intention & their response was completely out of context?",
   "url": "https://www.instagram.com/reel/DOIdTcZknqW/"
  },
  {
   "x": 1.0,
   "views": 14088,
   "date": "23 Mar 25",
   "topic": "Brand clarity and communication",
   "fmt": "Solo",
   "line": "In our last video, we broke down the W in the WHAC Method—your What, Who, and Why.",
   "url": "https://www.instagram.com/reel/DHiRJmKTOtJ/"
  },
  {
   "x": 1.0,
   "views": 8417,
   "date": "12 Aug 25",
   "topic": "Brand clarity and communication",
   "fmt": "Solo",
   "line": "Keep your brand message simple.",
   "url": "https://www.instagram.com/reel/DNQSpWNzhSj/"
  },
  {
   "x": 0.8,
   "views": 9912,
   "date": "29 Apr 25",
   "topic": "Brand clarity and communication",
   "fmt": "Solo",
   "line": "What gives you goosebumps?",
   "url": "https://www.instagram.com/reel/DJBvnmYTyK6/"
  },
  {
   "x": 0.6,
   "views": 7435,
   "date": "8 Apr 25",
   "topic": "Brand clarity and communication",
   "fmt": "Solo",
   "line": "Ever feel like you’re speaking a different language and struggling to get the right message across?",
   "url": "https://www.instagram.com/reel/DIL13zGTWq1/"
  },
  {
   "x": 0.6,
   "views": 10599,
   "date": "20 Mar 25",
   "topic": "Brand clarity and communication",
   "fmt": "Solo",
   "line": "Branding to me is all about clarity.",
   "url": "https://www.instagram.com/reel/DHcHPxlzoKS/"
  },
  {
   "x": 0.5,
   "views": 6076,
   "date": "10 Apr 25",
   "topic": "Brand clarity and communication",
   "fmt": "Solo",
   "line": "Level up your communication game!",
   "url": "https://www.instagram.com/reel/DIP-v3eTJzQ/"
  }
 ],
 "Authenticity, character and cringe": [
  {
   "x": 11.4,
   "views": 167768,
   "date": "17 Mar 25",
   "topic": "Authenticity, character and cringe",
   "fmt": "Solo",
   "line": "Authenticity is a starting point, not the destination.",
   "url": "https://www.instagram.com/reel/DHS8vI5zSUn/"
  },
  {
   "x": 3.2,
   "views": 28999,
   "date": "11 Sep 26",
   "topic": "Authenticity, character and cringe",
   "fmt": "Solo",
   "line": "The best way to dress for social media is dress as your own character, not what you think people want from you but how y...",
   "url": "https://www.instagram.com/reel/DdJE3WLt9OO/"
  },
  {
   "x": 1.1,
   "views": 9360,
   "date": "7 Sep 26",
   "topic": "Authenticity, character and cringe",
   "fmt": "Solo",
   "line": "If you want to crush socials and have a brand people love you need these three ingredients to combine.",
   "url": "https://www.instagram.com/reel/Dc-wUNstCQK/"
  },
  {
   "x": 0.9,
   "views": 11089,
   "date": "1 Apr 25",
   "topic": "Authenticity, character and cringe",
   "fmt": "Solo",
   "line": "If you want to stay relevant, you can’t be a one-dimensional character.",
   "url": "https://www.instagram.com/reel/DH5ilawzPch/"
  },
  {
   "x": 0.8,
   "views": 7906,
   "date": "30 Jul 25",
   "topic": "Authenticity, character and cringe",
   "fmt": "Solo",
   "line": "This whole notion of “cringe” is stupid.",
   "url": "https://www.instagram.com/reel/DMvu0WUzSN8/"
  },
  {
   "x": 0.7,
   "views": 6906,
   "date": "28 Jul 25",
   "topic": "Authenticity, character and cringe",
   "fmt": "Solo",
   "line": "Own your flaws before someone sells them as your downfall.",
   "url": "https://www.instagram.com/reel/DMph2R4T-ES/"
  },
  {
   "x": 0.7,
   "views": 6592,
   "date": "24 Jul 25",
   "topic": "Authenticity, character and cringe",
   "fmt": "Solo",
   "line": "Social media doesn’t just expose your content.",
   "url": "https://www.instagram.com/reel/DMfIvm8zSln/"
  },
  {
   "x": 0.6,
   "views": 6141,
   "date": "23 May 25",
   "topic": "Authenticity, character and cringe",
   "fmt": "Solo",
   "line": "You don’t need a dramatic backstory to share something meaningful.",
   "url": "https://www.instagram.com/reel/DJ_zedhTfpe/"
  }
 ]
};

type Carousel = { x: number; likes: number; comments: number; date: string; topic: string; kind: string; cta: boolean; line: string; what: string; url: string };

/* Carousels: Apify pull of the 53 carousels Dain posted 16 Dec 2024 to 12 Nov 2026 (17 Dec).
   One Agency Podcast collab left out. Instagram shows no views on carousels, so x = likes
   against the median of his previous 15 carousels. 3 with hidden likes are left out. */
const CAR_TOP: Carousel[] = [
 {
  "x": 30.7,
  "likes": 23863,
  "comments": 724,
  "date": "20 Jan 26",
  "topic": "Instagram and content craft",
  "kind": "Teaching",
  "cta": true,
  "line": "Nobody reads, everyone scans",
  "what": "How people scan carousels. Negative space, font hierarchy, one point per slide. Scan, read, save.",
  "url": "https://www.instagram.com/p/DTvDVHYkikz/"
 },
 {
  "x": 9.4,
  "likes": 8790,
  "comments": 820,
  "date": "13 Jun 25",
  "topic": "Famous brand stories",
  "kind": "Teaching",
  "cta": false,
  "line": "Disney lawsuit against Midjourney",
  "what": "AI, IP and brand dilution. Originality is your moat.",
  "url": "https://www.instagram.com/p/DK0pmxdTupE/"
 },
 {
  "x": 5.8,
  "likes": 2338,
  "comments": 47,
  "date": "13 Aug 26",
  "topic": "Why people buy (price, trust, emotion)",
  "kind": "Teaching",
  "cta": false,
  "line": "Why people say you are too expensive",
  "what": "Price isn't the reason. Person, product, process, proof. Find the broken P.",
  "url": "https://www.instagram.com/p/Db-uOGTHczv/"
 },
 {
  "x": 4.8,
  "likes": 3394,
  "comments": 96,
  "date": "14 Jan 26",
  "topic": "Why build a personal brand",
  "kind": "Teaching",
  "cta": true,
  "line": "Personal brand ladder",
  "what": "Trust ladder. Skepticism, criticism, consensus vs labour, premium, leverage pricing.",
  "url": "https://www.instagram.com/p/DTfjRFRkhPU/"
 },
 {
  "x": 4.5,
  "likes": 3170,
  "comments": 566,
  "date": "27 Jul 25",
  "topic": "What a brand is",
  "kind": "Teaching",
  "cta": true,
  "line": "Most brands have no gravity",
  "what": "Live brand test, 85 ecom founders, 80% failed. Purpose, position, promise.",
  "url": "https://www.instagram.com/p/DMlzTZtzWt_/"
 },
 {
  "x": 4.2,
  "likes": 2780,
  "comments": 142,
  "date": "7 Jan 26",
  "topic": "Instagram and content craft",
  "kind": "Teaching",
  "cta": false,
  "line": "2026 Instagram algorithm changes",
  "what": "Shares, saves, watch time and DMs over likes. Long comments beat short ones.",
  "url": "https://www.instagram.com/p/DTM1IS7kuGg/"
 },
 {
  "x": 3.4,
  "likes": 2294,
  "comments": 58,
  "date": "7 Aug 25",
  "topic": "Instagram and content craft",
  "kind": "Teaching",
  "cta": false,
  "line": "New Instagram content features",
  "what": "Repost tab, friends feed, map, 3 minute reels, vertical grid. What to do with each.",
  "url": "https://www.instagram.com/p/DNDCME7TNv4/"
 },
 {
  "x": 2.6,
  "likes": 2028,
  "comments": 108,
  "date": "25 Jan 26",
  "topic": "Niche and story",
  "kind": "Teaching",
  "cta": true,
  "line": "How to find your niche.exe",
  "what": "Niche = pain + tribe + proof + signal. You don't pick a niche, you earn one.",
  "url": "https://www.instagram.com/p/DT6i022klSp/"
 },
 {
  "x": 2.5,
  "likes": 2017,
  "comments": 118,
  "date": "22 Jan 26",
  "topic": "Mindset, time and growth",
  "kind": "Teaching",
  "cta": true,
  "line": "6% of 2026 is done",
  "what": "Time as tokens. 8,760 a year, about 1,205 left to invest. Your calendar is your character.",
  "url": "https://www.instagram.com/p/DT0JD4mkqzI/"
 },
 {
  "x": 2.4,
  "likes": 1855,
  "comments": 77,
  "date": "12 Jun 25",
  "topic": "What a brand is",
  "kind": "Teaching",
  "cta": false,
  "line": "Five types of brand language",
  "what": "Visual, verbal, strategic, emotive, behavioural. Visuals and words are only 40% of it.",
  "url": "https://www.instagram.com/p/DKy9voSTyNV/"
 },
 {
  "x": 2.4,
  "likes": 967,
  "comments": 20,
  "date": "4 Sep 26",
  "topic": "What a brand is",
  "kind": "Teaching",
  "cta": false,
  "line": "People don't buy the best brand",
  "what": "They buy the one they understand. The 3 second brand test: category, customer, value.",
  "url": "https://www.instagram.com/p/Dc3bdQDHbxb/"
 },
 {
  "x": 2.3,
  "likes": 2425,
  "comments": 50,
  "date": "15 May 26",
  "topic": "Instagram and content craft",
  "kind": "Teaching",
  "cta": true,
  "line": "Personal brand magnetism",
  "what": "Entertain, educate, character. Stack all three.",
  "url": "https://www.instagram.com/p/DYW4NBLnSn_/"
 },
 {
  "x": 2.2,
  "likes": 1734,
  "comments": 102,
  "date": "19 Jan 26",
  "topic": "Mindset, time and growth",
  "kind": "Teaching",
  "cta": false,
  "line": "People judge what they don't understand",
  "what": "Family and life photos with quotes on being yourself.",
  "url": "https://www.instagram.com/p/DTrhWHHkrWz/"
 },
 {
  "x": 2.1,
  "likes": 1671,
  "comments": 45,
  "date": "2 Feb 26",
  "topic": "Turning followers into buyers",
  "kind": "Teaching",
  "cta": false,
  "line": "Followers to fans funnel",
  "what": "9 stages from witness to super fan. Stage, activity, seeking, unlock.",
  "url": "https://www.instagram.com/p/DUQTUAXErzQ/"
 },
 {
  "x": 2.1,
  "likes": 1481,
  "comments": 144,
  "date": "6 Mar 25",
  "topic": "Why people buy (price, trust, emotion)",
  "kind": "Teaching",
  "cta": true,
  "line": "The horror of not being branded",
  "what": "Brand on the balance sheet, marketing on the P&L, sales in cashflow. Brand compounds over 1, 3, 5 years.",
  "url": "https://www.instagram.com/p/DG2cVZ4T0Z7/"
 }
];
/* [kind, posts, median x, share above 2 x, total likes] */
const CAR_KIND: [string, number, string, string, number][] = [
 [
  "Teaching",
  31,
  "1.82",
  "48%",
  70926
 ],
 [
  "Personal and promo",
  19,
  "0.36",
  "0%",
  7039
 ]
];
const CAR_TOPICS: [string, number, string][] = [
 [
  "Famous brand stories",
  2,
  "50%"
 ],
 [
  "Instagram and content craft",
  6,
  "67%"
 ],
 [
  "What a brand is",
  4,
  "75%"
 ],
 [
  "Niche and story",
  2,
  "50%"
 ],
 [
  "Why people buy (price, trust, emotion)",
  4,
  "50%"
 ],
 [
  "Why build a personal brand",
  4,
  "25%"
 ],
 [
  "Turning followers into buyers",
  4,
  "25%"
 ],
 [
  "Mindset, time and growth",
  5,
  "40%"
 ],
 [
  "Milestones and awards",
  7,
  "0%"
 ],
 [
  "Personal and team photos",
  3,
  "0%"
 ],
 [
  "Events and speaking",
  6,
  "0%"
 ],
 [
  "Program promos",
  3,
  "0%"
 ]
];
const CAR_TP: Record<string, Carousel[]> = {
 "Famous brand stories": [
  {
   "x": 9.4,
   "likes": 8790,
   "comments": 820,
   "date": "13 Jun 25",
   "topic": "Famous brand stories",
   "kind": "Teaching",
   "cta": false,
   "line": "Disney lawsuit against Midjourney",
   "what": "AI, IP and brand dilution. Originality is your moat.",
   "url": "https://www.instagram.com/p/DK0pmxdTupE/"
  },
  {
   "x": 0.9,
   "likes": 704,
   "comments": 17,
   "date": "14 Jul 25",
   "topic": "Famous brand stories",
   "kind": "Teaching",
   "cta": false,
   "line": "The man who saved Nike",
   "what": "Rob Strasser's 1977 manifesto. Logo is the lid, culture is the fire. 5 steps to a brand manifesto.",
   "url": "https://www.instagram.com/p/DMFRosfz7Yf/"
  }
 ],
 "Instagram and content craft": [
  {
   "x": 30.7,
   "likes": 23863,
   "comments": 724,
   "date": "20 Jan 26",
   "topic": "Instagram and content craft",
   "kind": "Teaching",
   "cta": true,
   "line": "Nobody reads, everyone scans",
   "what": "How people scan carousels. Negative space, font hierarchy, one point per slide. Scan, read, save.",
   "url": "https://www.instagram.com/p/DTvDVHYkikz/"
  },
  {
   "x": 4.2,
   "likes": 2780,
   "comments": 142,
   "date": "7 Jan 26",
   "topic": "Instagram and content craft",
   "kind": "Teaching",
   "cta": false,
   "line": "2026 Instagram algorithm changes",
   "what": "Shares, saves, watch time and DMs over likes. Long comments beat short ones.",
   "url": "https://www.instagram.com/p/DTM1IS7kuGg/"
  },
  {
   "x": 3.4,
   "likes": 2294,
   "comments": 58,
   "date": "7 Aug 25",
   "topic": "Instagram and content craft",
   "kind": "Teaching",
   "cta": false,
   "line": "New Instagram content features",
   "what": "Repost tab, friends feed, map, 3 minute reels, vertical grid. What to do with each.",
   "url": "https://www.instagram.com/p/DNDCME7TNv4/"
  },
  {
   "x": 2.3,
   "likes": 2425,
   "comments": 50,
   "date": "15 May 26",
   "topic": "Instagram and content craft",
   "kind": "Teaching",
   "cta": true,
   "line": "Personal brand magnetism",
   "what": "Entertain, educate, character. Stack all three.",
   "url": "https://www.instagram.com/p/DYW4NBLnSn_/"
  },
  {
   "x": 0.6,
   "likes": 406,
   "comments": 30,
   "date": "13 Jan 26",
   "topic": "Instagram and content craft",
   "kind": "Teaching",
   "cta": false,
   "line": "Seven top Instagram content formats",
   "what": "Range problem, not consistency. Future prediction, contrarian, lived experience, process, permission, first principles, standards.",
   "url": "https://www.instagram.com/p/DTcrbunkmDe/"
  },
  {
   "x": 0.3,
   "likes": 295,
   "comments": 24,
   "date": "24 Jan 26",
   "topic": "Instagram and content craft",
   "kind": "Teaching",
   "cta": false,
   "line": "(slides not loaded)",
   "what": "Caption: content isn't a diary.",
   "url": "https://www.instagram.com/p/DT4DbGhkokc/"
  }
 ],
 "What a brand is": [
  {
   "x": 4.5,
   "likes": 3170,
   "comments": 566,
   "date": "27 Jul 25",
   "topic": "What a brand is",
   "kind": "Teaching",
   "cta": true,
   "line": "Most brands have no gravity",
   "what": "Live brand test, 85 ecom founders, 80% failed. Purpose, position, promise.",
   "url": "https://www.instagram.com/p/DMlzTZtzWt_/"
  },
  {
   "x": 2.4,
   "likes": 1855,
   "comments": 77,
   "date": "12 Jun 25",
   "topic": "What a brand is",
   "kind": "Teaching",
   "cta": false,
   "line": "Five types of brand language",
   "what": "Visual, verbal, strategic, emotive, behavioural. Visuals and words are only 40% of it.",
   "url": "https://www.instagram.com/p/DKy9voSTyNV/"
  },
  {
   "x": 2.4,
   "likes": 967,
   "comments": 20,
   "date": "4 Sep 26",
   "topic": "What a brand is",
   "kind": "Teaching",
   "cta": false,
   "line": "People don't buy the best brand",
   "what": "They buy the one they understand. The 3 second brand test: category, customer, value.",
   "url": "https://www.instagram.com/p/Dc3bdQDHbxb/"
  },
  {
   "x": 0.9,
   "likes": 672,
   "comments": 82,
   "date": "28 Jan 26",
   "topic": "What a brand is",
   "kind": "Teaching",
   "cta": false,
   "line": "Basic b*tch brand starter pack",
   "what": "Generic value words (virtue, pleaser, future, markety). The brand value test.",
   "url": "https://www.instagram.com/p/DUDmHNLkl50/"
  }
 ],
 "Niche and story": [
  {
   "x": 2.6,
   "likes": 2028,
   "comments": 108,
   "date": "25 Jan 26",
   "topic": "Niche and story",
   "kind": "Teaching",
   "cta": true,
   "line": "How to find your niche.exe",
   "what": "Niche = pain + tribe + proof + signal. You don't pick a niche, you earn one.",
   "url": "https://www.instagram.com/p/DT6i022klSp/"
  },
  {
   "x": 1.3,
   "likes": 549,
   "comments": 17,
   "date": "30 Sep 26",
   "topic": "Niche and story",
   "kind": "Teaching",
   "cta": false,
   "line": "Your worst moments make money",
   "what": "5 story mechanics: afraid, lack, worth, feel, what do I do. Origin story to alter ego.",
   "url": "https://www.instagram.com/p/Dd6TTxJHR_E/"
  }
 ],
 "Why people buy (price, trust, emotion)": [
  {
   "x": 5.8,
   "likes": 2338,
   "comments": 47,
   "date": "13 Aug 26",
   "topic": "Why people buy (price, trust, emotion)",
   "kind": "Teaching",
   "cta": false,
   "line": "Why people say you are too expensive",
   "what": "Price isn't the reason. Person, product, process, proof. Find the broken P.",
   "url": "https://www.instagram.com/p/Db-uOGTHczv/"
  },
  {
   "x": 2.1,
   "likes": 1481,
   "comments": 144,
   "date": "6 Mar 25",
   "topic": "Why people buy (price, trust, emotion)",
   "kind": "Teaching",
   "cta": true,
   "line": "The horror of not being branded",
   "what": "Brand on the balance sheet, marketing on the P&L, sales in cashflow. Brand compounds over 1, 3, 5 years.",
   "url": "https://www.instagram.com/p/DG2cVZ4T0Z7/"
  },
  {
   "x": 1.6,
   "likes": 939,
   "comments": 152,
   "date": "4 Jun 25",
   "topic": "Why people buy (price, trust, emotion)",
   "kind": "Teaching",
   "cta": true,
   "line": "Don't sell features, sell emotions",
   "what": "Average brands sell features, good sell outcomes, great sell emotions. Webinar giveaway.",
   "url": "https://www.instagram.com/p/DKeR6p3TQ7S/"
  },
  {
   "x": 1.2,
   "likes": 798,
   "comments": 35,
   "date": "4 Aug 25",
   "topic": "Why people buy (price, trust, emotion)",
   "kind": "Teaching",
   "cta": false,
   "line": "Branding price is a myth",
   "what": "Too expensive means a broken P: person, problem, process, product.",
   "url": "https://www.instagram.com/p/DM7RFRbzEHI/"
  }
 ],
 "Why build a personal brand": [
  {
   "x": 4.8,
   "likes": 3394,
   "comments": 96,
   "date": "14 Jan 26",
   "topic": "Why build a personal brand",
   "kind": "Teaching",
   "cta": true,
   "line": "Personal brand ladder",
   "what": "Trust ladder. Skepticism, criticism, consensus vs labour, premium, leverage pricing.",
   "url": "https://www.instagram.com/p/DTfjRFRkhPU/"
  },
  {
   "x": 1.8,
   "likes": 1279,
   "comments": 534,
   "date": "1 Mar 25",
   "topic": "Why build a personal brand",
   "kind": "Teaching",
   "cta": true,
   "line": "2025 personal branding dilemma",
   "what": "Ads and SEO aren't the problem, you are. 4 clients in 2019 to 36 staff. Logos don't sell, faces do.",
   "url": "https://www.instagram.com/p/DGoth1HzMIB/"
  },
  {
   "x": 1.3,
   "likes": 859,
   "comments": 59,
   "date": "9 Jan 26",
   "topic": "Why build a personal brand",
   "kind": "Teaching",
   "cta": true,
   "line": "Why you're afraid to personal brand",
   "what": "Personal vs business brand, side by side. Face vs logo, fans vs advocates.",
   "url": "https://www.instagram.com/p/DTSIVRAEvXd/"
  },
  {
   "x": 1.0,
   "likes": 778,
   "comments": 20,
   "date": "28 Nov 25",
   "topic": "Why build a personal brand",
   "kind": "Teaching",
   "cta": false,
   "line": "The five arena's of brand influence",
   "what": "Core, work, circle, field, world. A personal brand starts at the core, not with TikTok dancing.",
   "url": "https://www.instagram.com/p/DRnfOkrEkEl/"
  }
 ],
 "Turning followers into buyers": [
  {
   "x": 2.1,
   "likes": 1671,
   "comments": 45,
   "date": "2 Feb 26",
   "topic": "Turning followers into buyers",
   "kind": "Teaching",
   "cta": false,
   "line": "Followers to fans funnel",
   "what": "9 stages from witness to super fan. Stage, activity, seeking, unlock.",
   "url": "https://www.instagram.com/p/DUQTUAXErzQ/"
  },
  {
   "x": 1.2,
   "likes": 1059,
   "comments": 138,
   "date": "6 Feb 26",
   "topic": "Turning followers into buyers",
   "kind": "Teaching",
   "cta": false,
   "line": "Nobody follows creators, they accumulate time",
   "what": "150+ hours from stranger to mentor. Minutes not views. Why long form converts.",
   "url": "https://www.instagram.com/p/DUa3RNfkiUd/"
  },
  {
   "x": 1.0,
   "likes": 402,
   "comments": 27,
   "date": "11 Aug 26",
   "topic": "Turning followers into buyers",
   "kind": "Teaching",
   "cta": false,
   "line": "The monetized content paradox",
   "what": "99% of content can't be monetised directly. 99% for distribution, 1% for offers.",
   "url": "https://www.instagram.com/p/Db5N8mjHYBQ/"
  },
  {
   "x": 0.4,
   "likes": 308,
   "comments": 28,
   "date": "12 Jan 26",
   "topic": "Turning followers into buyers",
   "kind": "Teaching",
   "cta": false,
   "line": "(slides not loaded)",
   "what": "Caption: monetising content isn't a vending machine.",
   "url": "https://www.instagram.com/p/DTZvW1nkrtV/"
  }
 ],
 "Mindset, time and growth": [
  {
   "x": 2.5,
   "likes": 2017,
   "comments": 118,
   "date": "22 Jan 26",
   "topic": "Mindset, time and growth",
   "kind": "Teaching",
   "cta": true,
   "line": "6% of 2026 is done",
   "what": "Time as tokens. 8,760 a year, about 1,205 left to invest. Your calendar is your character.",
   "url": "https://www.instagram.com/p/DT0JD4mkqzI/"
  },
  {
   "x": 2.2,
   "likes": 1734,
   "comments": 102,
   "date": "19 Jan 26",
   "topic": "Mindset, time and growth",
   "kind": "Teaching",
   "cta": false,
   "line": "People judge what they don't understand",
   "what": "Family and life photos with quotes on being yourself.",
   "url": "https://www.instagram.com/p/DTrhWHHkrWz/"
  },
  {
   "x": 0.8,
   "likes": 546,
   "comments": 22,
   "date": "6 Jan 26",
   "topic": "Mindset, time and growth",
   "kind": "Teaching",
   "cta": false,
   "line": "80/10/10 business growth framework",
   "what": "80% maintenance, 10% growth, 10% destruction. How Rivyl doubled in 12 months.",
   "url": "https://www.instagram.com/p/DTKeR3PEpPN/"
  },
  {
   "x": 0.4,
   "likes": 367,
   "comments": 35,
   "date": "8 Jul 25",
   "topic": "Mindset, time and growth",
   "kind": "Teaching",
   "cta": false,
   "line": "Why does this hurt so much",
   "what": "Two stage photos with a quote: because you're not meant to stay where you are.",
   "url": "https://www.instagram.com/p/DL2IN9jTDCd/"
  },
  {
   "x": 0.2,
   "likes": 158,
   "comments": 54,
   "date": "16 May 25",
   "topic": "Mindset, time and growth",
   "kind": "Teaching",
   "cta": false,
   "line": "Comment your greatest fear",
   "what": "3 photos of Dain. Comment your fear, give advice, act on someone's advice.",
   "url": "https://www.instagram.com/p/DJthtWXz1BI/"
  }
 ],
 "Milestones and awards": [
  {
   "x": 1.5,
   "likes": 1049,
   "comments": 43,
   "date": "14 Aug 25",
   "topic": "Milestones and awards",
   "kind": "Personal and promo",
   "cta": false,
   "line": "We're rebranding",
   "what": "Rivyl rebrand. 466+ brands built by 35+ people.",
   "url": "https://www.instagram.com/p/DNVhpPAzVrP/"
  },
  {
   "x": 0.8,
   "likes": 910,
   "comments": 195,
   "date": "25 Jun 25",
   "topic": "Milestones and awards",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(AI portrait of the podcast team)",
   "what": "Podcast passes 100,000 subs.",
   "url": "https://www.instagram.com/p/DLUaXNZTTz3/"
  },
  {
   "x": 0.6,
   "likes": 450,
   "comments": 91,
   "date": "13 Oct 25",
   "topic": "Milestones and awards",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(one photo)",
   "what": "Podcast 2nd anniversary.",
   "url": "https://www.instagram.com/p/DPvm8bHEhRg/"
  },
  {
   "x": 0.4,
   "likes": 363,
   "comments": 89,
   "date": "30 Jul 25",
   "topic": "Milestones and awards",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(speaking photos)",
   "what": "Podcast growth, humbling year.",
   "url": "https://www.instagram.com/p/DMufQDszlS9/"
  },
  {
   "x": 0.4,
   "likes": 408,
   "comments": 77,
   "date": "24 Feb 26",
   "topic": "Milestones and awards",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(one photo of Dain)",
   "what": "Thank you, this escalated quickly.",
   "url": "https://www.instagram.com/p/DVIe_5QklI8/"
  },
  {
   "x": 0.2,
   "likes": 251,
   "comments": 51,
   "date": "29 May 26",
   "topic": "Milestones and awards",
   "kind": "Personal and promo",
   "cta": false,
   "line": "21,000,000 views",
   "what": "Mumbrella podcast of the year.",
   "url": "https://www.instagram.com/p/DY64y1rnS5b/"
  },
  {
   "x": 0.2,
   "likes": 221,
   "comments": 65,
   "date": "23 May 26",
   "topic": "Milestones and awards",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(award photos)",
   "what": "Australian Web Awards, agency website of the year.",
   "url": "https://www.instagram.com/p/DYr3PYKHfq3/"
  }
 ],
 "Personal and team photos": [
  {
   "x": 0.7,
   "likes": 662,
   "comments": 40,
   "date": "13 Jul 25",
   "topic": "Personal and team photos",
   "kind": "Personal and promo",
   "cta": false,
   "line": "This isn't about perfection or praise",
   "what": "Team photo, fail 90 times and improve with 90 iterations.",
   "url": "https://www.instagram.com/p/DMB4NiyTevs/"
  },
  {
   "x": 0.3,
   "likes": 259,
   "comments": 18,
   "date": "7 Dec 25",
   "topic": "Personal and team photos",
   "kind": "Personal and promo",
   "cta": false,
   "line": "I need a tan",
   "what": "Photos, stage, team, family.",
   "url": "https://www.instagram.com/p/DR-mnjHkoC9/"
  },
  {
   "x": 0.2,
   "likes": 210,
   "comments": 28,
   "date": "4 Mar 26",
   "topic": "Personal and team photos",
   "kind": "Personal and promo",
   "cta": false,
   "line": "This is...",
   "what": "Childhood photos of the Rivyl team, one per person.",
   "url": "https://www.instagram.com/p/DVcu0gAk9y4/"
  }
 ],
 "Events and speaking": [
  {
   "x": 1.2,
   "likes": 396,
   "comments": 48,
   "date": "12 Nov 26",
   "topic": "Events and speaking",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(keynote photos)",
   "what": "Thank you Germany, Hully keynote.",
   "url": "https://www.instagram.com/p/DfptVoiiNzA/"
  },
  {
   "x": 0.8,
   "likes": 582,
   "comments": 78,
   "date": "27 May 25",
   "topic": "Events and speaking",
   "kind": "Personal and promo",
   "cta": false,
   "line": "I'm a comedian",
   "what": "Speaking at Modern Owners, Romania.",
   "url": "https://www.instagram.com/p/DKJpbcLzHnB/"
  },
  {
   "x": 0.4,
   "likes": 146,
   "comments": 7,
   "date": "16 Oct 26",
   "topic": "Events and speaking",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(bootcamp photos)",
   "what": "Desk photos, caption on safe content being invisible.",
   "url": "https://www.instagram.com/p/Deit4b-nWw2/"
  },
  {
   "x": 0.2,
   "likes": 168,
   "comments": 14,
   "date": "24 Jul 26",
   "topic": "Events and speaking",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(workshop photos)",
   "what": "Thanks for having me Brisbane.",
   "url": "https://www.instagram.com/p/DbLHGt-nYSm/"
  },
  {
   "x": 0.2,
   "likes": 140,
   "comments": 11,
   "date": "11 Jul 25",
   "topic": "Events and speaking",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(photo of his book on a shelf)",
   "what": "Thanks for having me, event photos.",
   "url": "https://www.instagram.com/p/DL92_FVzOrl/"
  },
  {
   "x": 0.1,
   "likes": 94,
   "comments": 9,
   "date": "29 May 25",
   "topic": "Events and speaking",
   "kind": "Personal and promo",
   "cta": false,
   "line": "Agency Podcast x Wix Studios",
   "what": "Podcast sponsorship announcement.",
   "url": "https://www.instagram.com/p/DKQXX0yzWQG/"
  }
 ],
 "Program promos": [
  {
   "x": 0.5,
   "likes": 406,
   "comments": 298,
   "date": "12 Dec 25",
   "topic": "Program promos",
   "kind": "Personal and promo",
   "cta": true,
   "line": "(Brand Cult badge)",
   "what": "Mastermind spots, comment PSYCHO.",
   "url": "https://www.instagram.com/p/DSKc7PtEs0I/"
  },
  {
   "x": 0.2,
   "likes": 193,
   "comments": 5,
   "date": "2 Jul 26",
   "topic": "Program promos",
   "kind": "Personal and promo",
   "cta": false,
   "line": "(team strategy session photos)",
   "what": "New era of branding, advisory program.",
   "url": "https://www.instagram.com/p/DaSEr_SHdas/"
  },
  {
   "x": 0.1,
   "likes": 131,
   "comments": 14,
   "date": "21 Jul 26",
   "topic": "Program promos",
   "kind": "Personal and promo",
   "cta": true,
   "line": "(slides not loaded)",
   "what": "Cohort 2 complete.",
   "url": "https://www.instagram.com/p/DbEYH5sElqk/"
  }
 ]
};

function CarRow({ c, showTopic }: { c: Carousel; showTopic: boolean }) {
  return (
    <a href={c.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.03] transition-colors">
      <span className={`font-display text-lg font-extrabold w-16 flex-shrink-0 ${c.x < 2 ? 'text-zinc-600' : 'text-white'}`}>{c.x.toFixed(1)}x</span>
      <span className="flex-1 min-w-0">
        <span className="block text-zinc-200 leading-snug">{c.line.startsWith('(') ? c.line : `"${c.line}"`}</span>
        {c.what && <span className="block text-sm text-zinc-400 mt-1 leading-snug">{c.what}</span>}
        <span className="block text-xs text-zinc-500 mt-1">
          {showTopic ? `${c.topic} - ` : ''}{c.likes.toLocaleString('en-AU')} likes - {c.comments.toLocaleString('en-AU')} comments - {c.date}{c.cta ? ' - comment giveaway' : ''}
        </span>
      </span>
      <ArrowUpRight className="w-4 h-4 text-zinc-500 mt-1 flex-shrink-0" />
    </a>
  );
}

const TABS = [
  { id: 'data', label: 'Your data' },
  { id: 'topics', label: 'By topic' },
  { id: 'carousels', label: 'Carousels' },
];

function PostRow({ p, showTopic, dim }: { p: Post; showTopic: boolean; dim: boolean }) {
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.03] transition-colors"
    >
      <span className={`font-display text-lg font-extrabold w-16 flex-shrink-0 ${dim && p.x < 2 ? 'text-zinc-600' : 'text-white'}`}>{p.x.toFixed(1)}x</span>
      <span className="flex-1 min-w-0">
        <span className="block text-zinc-200 leading-snug">"{p.line}"</span>
        <span className="block text-xs text-zinc-500 mt-1">
          {showTopic ? `${p.topic} - ` : ''}{p.fmt} - {p.views.toLocaleString('en-AU')} views - {p.date}
        </span>
      </span>
      <ArrowUpRight className="w-4 h-4 text-zinc-500 mt-1 flex-shrink-0" />
    </a>
  );
}

export default function DainData() {
  const ids = TABS.map((t) => t.id);
  const fromHash = () => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return ids.includes(h) ? h : 'data';
  };
  const [tab, setTab] = React.useState<string>(fromHash);
  React.useEffect(() => {
    const on = () => setTab(fromHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const change = (id: string) => {
    setTab(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <PasswordGate storageKey="dain-unlocked">
      <div className="min-h-screen bg-base">
        <SEO title="Dain - Your content data" description="Content data." path="/dainwalker" noIndex />
        <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

        <section className="pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="accent-line mb-8" />
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">For Dain</p>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.08] mb-6">
              Your content
              <br />
              <span className="text-zinc-500">by the numbers.</span>
            </h1>
            <P className="text-zinc-500 text-sm">
              139 Instagram posts, Jan 2025 to Sep 2026. Podcast clips are left out because they're boosted. Each post is measured against your 30 posts before it, so a quiet month or a big month doesn't skew it.
            </P>
          </div>
        </section>

        <div className="border-y border-zinc-800">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-5 pb-4 -mb-10">
            <Tabs tabs={TABS} active={tab} onChange={change} />
          </div>
        </div>

        {tab === 'data' && (
          <Wrap>
            <Kicker>Your data</Kicker>
            <H2 className="mb-10">Your posts above 3 x.</H2>
            <div className="space-y-12">
              {TIERS.map((tier) => (
                <div key={tier.label}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{tier.label}</h3>
                    <span className="text-sm font-medium text-blue-400">{tier.action} - {tier.count} posts</span>
                  </div>
                  <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                    {tier.posts.map((p) => (
                      <PostRow key={p.url} p={p} showTopic dim={false} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Wrap>
        )}

        {tab === 'topics' && (
          <Wrap>
            <Kicker>By topic</Kicker>
            <H2 className="mb-10">Your core topics.</H2>
            <div className="space-y-12">
              {TOPICS.map(([t, n, h]) => (
                <div key={t}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{t}</h3>
                    <span className="text-sm font-medium text-blue-400">{n} posts - {h} above 2 x</span>
                  </div>
                  <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                    {(TOPIC_POSTS[t] || []).map((p) => (
                      <PostRow key={p.url} p={p} showTopic={false} dim />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Wrap>
        )}

        {tab === 'carousels' && (
          <>
            <Wrap>
              <Kicker>Carousels</Kicker>
              <H2 className="mb-4">Your carousels above 2 x.</H2>
              <P className="mb-10 text-zinc-500 text-sm">
                50 carousels, Jan 2025 to Nov 2026. Instagram doesn't show views on carousels, so each one is measured on likes against your 15 carousels before it. Topics come from reading every slide, not the caption. Comment giveaway posts are marked, their comments are inflated.
              </P>
              <div className="divide-y divide-white/5 rounded-2xl border border-white/10 mb-12">
                {CAR_KIND.map(([k, n, m, h, l]) => (
                  <div key={k} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 px-5 py-4">
                    <span className="font-display text-lg font-extrabold text-white w-20 flex-shrink-0">{m}x</span>
                    <span className="flex-1 min-w-[10rem] text-zinc-200">{k}</span>
                    <span className="text-xs text-zinc-500">{n} carousels - {h} above 2 x - {l.toLocaleString('en-AU')} likes</span>
                  </div>
                ))}
              </div>
              <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                {CAR_TOP.map((c) => (
                  <CarRow key={c.url} c={c} showTopic />
                ))}
              </div>
            </Wrap>
            <div className="gradient-line" />
            <Wrap>
              <Kicker>Carousels by topic</Kicker>
              <H2 className="mb-10">Topics with 2 or more carousels.</H2>
              <div className="space-y-12">
                {CAR_TOPICS.map(([t, n, h]) => (
                  <div key={t}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                      <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{t}</h3>
                      <span className="text-sm font-medium text-blue-400">{n} carousels - {h} above 2 x</span>
                    </div>
                    <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                      {(CAR_TP[t] || []).map((c) => (
                        <CarRow key={c.url} c={c} showTopic={false} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Wrap>
          </>
        )}

        <Footer />
      </div>
    </PasswordGate>
  );
}
