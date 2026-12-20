import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Tabs } from '../components/undeniable/Bits';
import PasswordGate from '../components/PasswordGate';

/* Jeremy Haynes (@jeremy). Content data page, same shape as /dainwalker.
   Sean, 20 Dec 2026: "produce some opportunities for @jeremy, it should have his data".
   Source: Sandcastles, his last 600 reels (17 Jun to 18 Dec 2026). Baseline = median of his
   previous 30 reels. Topics tagged from the full captions. Built from
   ~/Desktop/Bottleneck Analysis/builder/jeremy_tsx.py. Opportunities = rows from the numbers only. */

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
  "count": 1,
  "posts": [
   {
    "x": 10.9,
    "views": 83681,
    "date": "16 Oct 26",
    "topic": "Inside the business",
    "fmt": "Story",
    "line": "Before any tweet or clip goes out, two people on my team have to approve it.",
    "url": "https://www.instagram.com/reel/Dejzvu-jz8k/"
   }
  ]
 },
 {
  "label": "5 x above baseline",
  "action": "Repurpose second",
  "count": 8,
  "posts": [
   {
    "x": 8.3,
    "views": 70369,
    "date": "15 Nov 26",
    "topic": "Personal life",
    "fmt": "Story",
    "line": "I’m under attack lol",
    "url": "https://www.instagram.com/reel/DfxTrtfBw5M/"
   },
   {
    "x": 7.0,
    "views": 39402,
    "date": "19 Aug 26",
    "topic": "Churn and retention",
    "fmt": "Principle",
    "line": "Five attributes keep clients long term, and the first three do most of the work.",
    "url": "https://www.instagram.com/reel/DcPA_b5Fbl3/"
   },
   {
    "x": 6.6,
    "views": 46323,
    "date": "18 Dec 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "This founder is doing about $200K to $250K a month in the Spanish-speaking market without any sales calls.",
    "url": "https://www.instagram.com/reel/DhGdLPGCiSB/"
   },
   {
    "x": 6.0,
    "views": 46434,
    "date": "20 Aug 26",
    "topic": "Why scale now",
    "fmt": "Story",
    "line": "Eight grand a month feels stable right up until something costs five thousand dollars on a day you weren't expecting it.",
    "url": "https://www.instagram.com/reel/DcRMnijCbyz/"
   },
   {
    "x": 5.4,
    "views": 53985,
    "date": "22 Oct 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "Opening my $25M award!",
    "url": "https://www.instagram.com/reel/Dex-TVvxKpM/"
   },
   {
    "x": 5.2,
    "views": 41976,
    "date": "4 Nov 26",
    "topic": "Inside the business",
    "fmt": "Story",
    "line": "Last time I explained my two-step content approval process, and people loved it.",
    "url": "https://www.instagram.com/reel/DfU8ZhrE_DQ/"
   },
   {
    "x": 5.2,
    "views": 28906,
    "date": "12 Oct 26",
    "topic": "Meta platform knowledge",
    "fmt": "Story",
    "line": "A business doing $6 million a month was on the edge of collapse.",
    "url": "https://www.instagram.com/reel/DeZnD_Xk5wC/"
   },
   {
    "x": 5.1,
    "views": 36114,
    "date": "15 Dec 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "The expenses it takes to build a big business scare most people off before they ever get there.",
    "url": "https://www.instagram.com/reel/Dg-hBpgzQyI/"
   }
  ]
 },
 {
  "label": "3 x above baseline",
  "action": "Repurpose third",
  "count": 28,
  "posts": [
   {
    "x": 4.8,
    "views": 42282,
    "date": "16 Nov 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "I’m back - let’s get richer",
    "url": "https://www.instagram.com/reel/DfzsZkrxXA5/"
   },
   {
    "x": 4.8,
    "views": 19536,
    "date": "1 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "Making $100K to $300K a month doesn’t automatically mean you’re wealthy.",
    "url": "https://www.instagram.com/reel/DgaXBV3y1AT/"
   },
   {
    "x": 4.5,
    "views": 22382,
    "date": "3 Dec 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A member doing over $20M a year once told me he didn’t need help with tactics.",
    "url": "https://www.instagram.com/reel/Dgf8B9DToaq/"
   },
   {
    "x": 4.4,
    "views": 19750,
    "date": "21 Jul 26",
    "topic": "Show rates and confirmation",
    "fmt": "Story",
    "line": "75% show rate.",
    "url": "https://www.instagram.com/reel/DbD8vGwgaVX/"
   },
   {
    "x": 4.4,
    "views": 24869,
    "date": "8 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "At $100K to $300K a month, life gets a lot better.",
    "url": "https://www.instagram.com/reel/DgsYoYtB5iC/"
   },
   {
    "x": 4.0,
    "views": 23119,
    "date": "14 Oct 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Businesses doing $100K to $300K a month tend to overcomplicate everything about getting to the next level.",
    "url": "https://www.instagram.com/reel/Deew2mPFlRH/"
   },
   {
    "x": 3.9,
    "views": 26616,
    "date": "11 Sep 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "Assume every lead is going to research you between booking and showing.",
    "url": "https://www.instagram.com/reel/DdJr2c4iOQI/"
   },
   {
    "x": 3.9,
    "views": 17153,
    "date": "2 Dec 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A member thought he had lost a $100K deal.",
    "url": "https://www.instagram.com/reel/Dgc76-yNIpv/"
   },
   {
    "x": 3.8,
    "views": 14135,
    "date": "30 Nov 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "When we built JeremyAi, an AI clone of me, we made it agentic so it could go out and actually do things.",
    "url": "https://www.instagram.com/reel/DgX5GaWq8cf/"
   },
   {
    "x": 3.8,
    "views": 13724,
    "date": "7 Aug 26",
    "topic": "Scaling trough",
    "fmt": "Principle",
    "line": "There is a trough between where you are and where you want to be.",
    "url": "https://www.instagram.com/reel/DbvztqcCa65/"
   },
   {
    "x": 3.8,
    "views": 33145,
    "date": "18 Nov 26",
    "topic": "AI agents and workflows",
    "fmt": "Story",
    "line": "The goal of an AI setter is simple: give your list real value, then make a contextual pitch at the right moment.",
    "url": "https://www.instagram.com/reel/Df4_i0yPOP9/"
   },
   {
    "x": 3.7,
    "views": 20915,
    "date": "9 Oct 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Selling to wealthy buyers and selling to the mass market are two completely different businesses.",
    "url": "https://www.instagram.com/reel/DeSUX1aiEEt/"
   },
   {
    "x": 3.7,
    "views": 32977,
    "date": "16 Oct 26",
    "topic": "Call funnel and VSL",
    "fmt": "Story",
    "line": "I ran the same sales page for years.",
    "url": "https://www.instagram.com/reel/Dej6VwXgPLt/"
   },
   {
    "x": 3.7,
    "views": 26908,
    "date": "15 Oct 26",
    "topic": "Personal life",
    "fmt": "Story",
    "line": "Quick fitness update.",
    "url": "https://www.instagram.com/reel/DehciKIlDQ8/"
   },
   {
    "x": 3.7,
    "views": 26640,
    "date": "11 Dec 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "I can often tell how much a business makes just from how the founder talks.",
    "url": "https://www.instagram.com/reel/Dg0Ury1lTAP/"
   },
   {
    "x": 3.6,
    "views": 20415,
    "date": "16 Sep 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Most people think a personal brand should squeeze every possible dollar out of every possible buyer.",
    "url": "https://www.instagram.com/reel/DdXGITgCX2_/"
   },
   {
    "x": 3.6,
    "views": 39204,
    "date": "16 Oct 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Principle",
    "line": "$50K a month sounds like you’ve made it.",
    "url": "https://www.instagram.com/reel/DekBXA0ETcN/"
   },
   {
    "x": 3.5,
    "views": 15237,
    "date": "17 Aug 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "There are experts saying certain call funnel numbers just aren't achievable anymore.",
    "url": "https://www.instagram.com/reel/DcJUE19mJ4v/"
   },
   {
    "x": 3.4,
    "views": 41954,
    "date": "16 Oct 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "I sat down with a founder doing $400K a month who wants to hit $1M a month in 60 days.",
    "url": "https://www.instagram.com/reel/DekINuXCYqf/"
   },
   {
    "x": 3.4,
    "views": 26375,
    "date": "30 Oct 26",
    "topic": "Getting outside diagnosis",
    "fmt": "Principle",
    "line": "The fastest way to get results from a mentor is to stop fighting the process.",
    "url": "https://www.instagram.com/reel/DfILRUPDNuF/"
   },
   {
    "x": 3.4,
    "views": 21840,
    "date": "19 Aug 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Principle",
    "line": "Jeremy AI crossed $150,000 a month in recurring revenue, roughly $1.7 million annualized, from a product that launched i...",
    "url": "https://www.instagram.com/reel/DcPHXMWD_i_/"
   },
   {
    "x": 3.3,
    "views": 18526,
    "date": "13 Oct 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "You can’t show up as your best self in your business while you’re running on defeat.",
    "url": "https://www.instagram.com/reel/DecFOt8DAXn/"
   },
   {
    "x": 3.3,
    "views": 23457,
    "date": "31 Aug 26",
    "topic": "JeremyAi features",
    "fmt": "Story",
    "line": "Someone told me he hit a million a month in euros watching my free content and never bought a thing, because the free co...",
    "url": "https://www.instagram.com/reel/DctrnHJD6IP/"
   },
   {
    "x": 3.3,
    "views": 22296,
    "date": "6 Oct 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "Doing what works even when you don't enjoy it is one of the most underrated traits in business.",
    "url": "https://www.instagram.com/reel/DeKfFMXASyu/"
   },
   {
    "x": 3.2,
    "views": 19344,
    "date": "15 Sep 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "Between 100K and 300K a month, everything feels harder than it should.",
    "url": "https://www.instagram.com/reel/DdUF3YFjX0z/"
   },
   {
    "x": 3.2,
    "views": 24513,
    "date": "22 Aug 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "POV you buy your first Rolls Royce Phantom",
    "url": "https://www.instagram.com/reel/DcUybEjR--A/"
   },
   {
    "x": 3.1,
    "views": 25617,
    "date": "3 Nov 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "The richest member of Inner Circle, doing $12 million a month, checks his Trustpilot reviews every day the way most peop...",
    "url": "https://www.instagram.com/reel/DfSlVl8j23f/"
   },
   {
    "x": 3.0,
    "views": 31894,
    "date": "26 Aug 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "A founder told me he dropped 50 grand on a watch and made the call in two days.",
    "url": "https://www.instagram.com/reel/Dcgl_tGH9zT/"
   }
  ]
 }
];

const TOPICS: [string, number, string][] = [
 [
  "Lifestyle and personal",
  18,
  "50%"
 ],
 [
  "Member and founder results",
  33,
  "39%"
 ],
 [
  "Organic content",
  20,
  "35%"
 ],
 [
  "Team and operations",
  22,
  "23%"
 ],
 [
  "JeremyAi",
  75,
  "20%"
 ],
 [
  "Mindset and operator habits",
  131,
  "15%"
 ],
 [
  "Offer, pricing and messaging",
  95,
  "15%"
 ],
 [
  "Funnels",
  99,
  "13%"
 ],
 [
  "Paid ads and creative",
  65,
  "11%"
 ],
 [
  "Sales team and closing",
  32,
  "0%"
 ]
];

const TOPIC_POSTS: Record<string, Post[]> = {
 "Lifestyle and personal": [
  {
   "x": 8.3,
   "views": 70369,
   "date": "15 Nov 26",
   "topic": "Personal life",
   "fmt": "Story",
   "line": "I’m under attack lol",
   "url": "https://www.instagram.com/reel/DfxTrtfBw5M/"
  },
  {
   "x": 3.7,
   "views": 26908,
   "date": "15 Oct 26",
   "topic": "Personal life",
   "fmt": "Story",
   "line": "Quick fitness update.",
   "url": "https://www.instagram.com/reel/DehciKIlDQ8/"
  },
  {
   "x": 3.2,
   "views": 24513,
   "date": "22 Aug 26",
   "topic": "Cars and collections",
   "fmt": "Story",
   "line": "POV you buy your first Rolls Royce Phantom",
   "url": "https://www.instagram.com/reel/DcUybEjR--A/"
  },
  {
   "x": 2.9,
   "views": 26991,
   "date": "27 Oct 26",
   "topic": "Cars and collections",
   "fmt": "Story",
   "line": "Quick collection update.",
   "url": "https://www.instagram.com/reel/DfAc6EngZIY/"
  },
  {
   "x": 2.5,
   "views": 17935,
   "date": "17 Dec 26",
   "topic": "Personal life",
   "fmt": "Story",
   "line": "I’ll make sure we beat the editing team for that one boys",
   "url": "https://www.instagram.com/reel/DhCFtDUxDCB/"
  },
  {
   "x": 2.4,
   "views": 14362,
   "date": "13 Oct 26",
   "topic": "Office",
   "fmt": "Story",
   "line": "Most people have seen the megalodon on the side of my office, but few have seen the whole story the building tells.",
   "url": "https://www.instagram.com/reel/DecS64wAZr1/"
  },
  {
   "x": 2.4,
   "views": 15347,
   "date": "14 Oct 26",
   "topic": "Office",
   "fmt": "Story",
   "line": "Owning a commercial building comes with problems nobody warns you about.",
   "url": "https://www.instagram.com/reel/Dee-pcLCG0z/"
  },
  {
   "x": 2.3,
   "views": 13900,
   "date": "3 Oct 26",
   "topic": "Office",
   "fmt": "Story",
   "line": "Megalodon Marketing HQ",
   "url": "https://www.instagram.com/reel/DeDKYDox2ht/"
  }
 ],
 "Member and founder results": [
  {
   "x": 6.6,
   "views": 46323,
   "date": "18 Dec 26",
   "topic": "Founder breakdowns",
   "fmt": "Story",
   "line": "This founder is doing about $200K to $250K a month in the Spanish-speaking market without any sales calls.",
   "url": "https://www.instagram.com/reel/DhGdLPGCiSB/"
  },
  {
   "x": 5.4,
   "views": 53985,
   "date": "22 Oct 26",
   "topic": "Member results",
   "fmt": "Story",
   "line": "Opening my $25M award!",
   "url": "https://www.instagram.com/reel/Dex-TVvxKpM/"
  },
  {
   "x": 4.5,
   "views": 22382,
   "date": "3 Dec 26",
   "topic": "Founder breakdowns",
   "fmt": "Story",
   "line": "A member doing over $20M a year once told me he didn’t need help with tactics.",
   "url": "https://www.instagram.com/reel/Dgf8B9DToaq/"
  },
  {
   "x": 3.7,
   "views": 26640,
   "date": "11 Dec 26",
   "topic": "Founder breakdowns",
   "fmt": "Story",
   "line": "I can often tell how much a business makes just from how the founder talks.",
   "url": "https://www.instagram.com/reel/Dg0Ury1lTAP/"
  },
  {
   "x": 3.4,
   "views": 41954,
   "date": "16 Oct 26",
   "topic": "Founder breakdowns",
   "fmt": "Story",
   "line": "I sat down with a founder doing $400K a month who wants to hit $1M a month in 60 days.",
   "url": "https://www.instagram.com/reel/DekINuXCYqf/"
  },
  {
   "x": 3.3,
   "views": 18526,
   "date": "13 Oct 26",
   "topic": "Member results",
   "fmt": "Story",
   "line": "You can’t show up as your best self in your business while you’re running on defeat.",
   "url": "https://www.instagram.com/reel/DecFOt8DAXn/"
  },
  {
   "x": 3.1,
   "views": 25617,
   "date": "3 Nov 26",
   "topic": "Member results",
   "fmt": "Story",
   "line": "The richest member of Inner Circle, doing $12 million a month, checks his Trustpilot reviews every day the way most peop...",
   "url": "https://www.instagram.com/reel/DfSlVl8j23f/"
  },
  {
   "x": 2.8,
   "views": 26062,
   "date": "25 Aug 26",
   "topic": "Founder breakdowns",
   "fmt": "Story",
   "line": "A founder doing 3 to 400K a month sat down with me in Miami and admitted he was stalled with no clear reasons why.",
   "url": "https://www.instagram.com/reel/Dcd6PFjH9rq/"
  }
 ],
 "Organic content": [
  {
   "x": 3.3,
   "views": 22296,
   "date": "6 Oct 26",
   "topic": "Organic and retargeting content",
   "fmt": "Principle",
   "line": "Doing what works even when you don't enjoy it is one of the most underrated traits in business.",
   "url": "https://www.instagram.com/reel/DeKfFMXASyu/"
  },
  {
   "x": 2.9,
   "views": 21249,
   "date": "15 Oct 26",
   "topic": "Organic and retargeting content",
   "fmt": "Story",
   "line": "For 30 days I ignored every organic rule I was ever taught.",
   "url": "https://www.instagram.com/reel/DehVyUDjISU/"
  },
  {
   "x": 2.4,
   "views": 14315,
   "date": "13 Oct 26",
   "topic": "Organic and retargeting content",
   "fmt": "Story",
   "line": "Over the past stretch, my team pushed every platform hard.",
   "url": "https://www.instagram.com/reel/DecMIKhDUnq/"
  },
  {
   "x": 2.2,
   "views": 12682,
   "date": "13 Oct 26",
   "topic": "Organic and retargeting content",
   "fmt": "Principle",
   "line": "The real sales process for a high ticket offer doesn’t happen only on the call.",
   "url": "https://www.instagram.com/reel/DecniIDCLJ2/"
  },
  {
   "x": 2.1,
   "views": 11947,
   "date": "17 Sep 26",
   "topic": "Organic and retargeting content",
   "fmt": "Story",
   "line": "Content is worth filming at every stage of business.",
   "url": "https://www.instagram.com/reel/DdZIyb2jNN3/"
  },
  {
   "x": 2.1,
   "views": 12775,
   "date": "10 Dec 26",
   "topic": "Organic and retargeting content",
   "fmt": "Principle",
   "line": "Your audience notices sameness before they notice your message.",
   "url": "https://www.instagram.com/reel/Dgx2zRrhQTj/"
  },
  {
   "x": 2.1,
   "views": 12233,
   "date": "18 Sep 26",
   "topic": "Organic and retargeting content",
   "fmt": "Story",
   "line": "Posting more isn't a scaling strategy on its own.",
   "url": "https://www.instagram.com/reel/Ddb0PUplL0P/"
  },
  {
   "x": 1.3,
   "views": 11747,
   "date": "10 Nov 26",
   "topic": "Organic and retargeting content",
   "fmt": "Story",
   "line": "If your old content stops reaching your old audience after a pivot, that's the algorithm doing its job.",
   "url": "https://www.instagram.com/reel/DfkSWbqDv8J/"
  }
 ],
 "Team and operations": [
  {
   "x": 10.9,
   "views": 83681,
   "date": "16 Oct 26",
   "topic": "Inside the business",
   "fmt": "Story",
   "line": "Before any tweet or clip goes out, two people on my team have to approve it.",
   "url": "https://www.instagram.com/reel/Dejzvu-jz8k/"
  },
  {
   "x": 5.2,
   "views": 41976,
   "date": "4 Nov 26",
   "topic": "Inside the business",
   "fmt": "Story",
   "line": "Last time I explained my two-step content approval process, and people loved it.",
   "url": "https://www.instagram.com/reel/DfU8ZhrE_DQ/"
  },
  {
   "x": 3.2,
   "views": 19344,
   "date": "15 Sep 26",
   "topic": "Roles and ownership",
   "fmt": "Principle",
   "line": "Between 100K and 300K a month, everything feels harder than it should.",
   "url": "https://www.instagram.com/reel/DdUF3YFjX0z/"
  },
  {
   "x": 2.9,
   "views": 28561,
   "date": "20 Oct 26",
   "topic": "Roles and ownership",
   "fmt": "Principle",
   "line": "What got you to $100K to $300K a month usually won’t get you much further.",
   "url": "https://www.instagram.com/reel/DeupJUQCDt9/"
  },
  {
   "x": 2.5,
   "views": 21886,
   "date": "17 Nov 26",
   "topic": "Inside the business",
   "fmt": "Story",
   "line": "Some of the biggest players in AI are talking about how computing power should be allocated across the world.",
   "url": "https://www.instagram.com/reel/Df2T7i9HN9B/"
  },
  {
   "x": 1.6,
   "views": 12718,
   "date": "4 Nov 26",
   "topic": "Hiring and team",
   "fmt": "Principle",
   "line": "If a hire feels easy, ask yourself why.",
   "url": "https://www.instagram.com/reel/DfVDPreir1f/"
  },
  {
   "x": 1.4,
   "views": 8112,
   "date": "7 Dec 26",
   "topic": "Agencies",
   "fmt": "Principle",
   "line": "Knowing how paid ads work lets you tell right away whether the person running them is bad at their job or just has a goo...",
   "url": "https://www.instagram.com/reel/Dgp6s21ppLH/"
  },
  {
   "x": 1.2,
   "views": 5587,
   "date": "2 Dec 26",
   "topic": "Agencies",
   "fmt": "Principle",
   "line": "Many high ticket businesses have been burned by marketing agencies, sometimes five times or more.",
   "url": "https://www.instagram.com/reel/DgdCrAfsUzE/"
  }
 ],
 "JeremyAi": [
  {
   "x": 4.0,
   "views": 23119,
   "date": "14 Oct 26",
   "topic": "Why JeremyAi",
   "fmt": "Principle",
   "line": "Businesses doing $100K to $300K a month tend to overcomplicate everything about getting to the next level.",
   "url": "https://www.instagram.com/reel/Deew2mPFlRH/"
  },
  {
   "x": 3.9,
   "views": 17153,
   "date": "2 Dec 26",
   "topic": "JeremyAi user results",
   "fmt": "Story",
   "line": "A member thought he had lost a $100K deal.",
   "url": "https://www.instagram.com/reel/Dgc76-yNIpv/"
  },
  {
   "x": 3.8,
   "views": 14135,
   "date": "30 Nov 26",
   "topic": "JeremyAi features",
   "fmt": "Principle",
   "line": "When we built JeremyAi, an AI clone of me, we made it agentic so it could go out and actually do things.",
   "url": "https://www.instagram.com/reel/DgX5GaWq8cf/"
  },
  {
   "x": 3.8,
   "views": 33145,
   "date": "18 Nov 26",
   "topic": "AI agents and workflows",
   "fmt": "Story",
   "line": "The goal of an AI setter is simple: give your list real value, then make a contextual pitch at the right moment.",
   "url": "https://www.instagram.com/reel/Df4_i0yPOP9/"
  },
  {
   "x": 3.6,
   "views": 39204,
   "date": "16 Oct 26",
   "topic": "JeremyAi pricing and growth",
   "fmt": "Principle",
   "line": "$50K a month sounds like you’ve made it.",
   "url": "https://www.instagram.com/reel/DekBXA0ETcN/"
  },
  {
   "x": 3.4,
   "views": 21840,
   "date": "19 Aug 26",
   "topic": "JeremyAi pricing and growth",
   "fmt": "Principle",
   "line": "Jeremy AI crossed $150,000 a month in recurring revenue, roughly $1.7 million annualized, from a product that launched i...",
   "url": "https://www.instagram.com/reel/DcPHXMWD_i_/"
  },
  {
   "x": 3.3,
   "views": 23457,
   "date": "31 Aug 26",
   "topic": "JeremyAi features",
   "fmt": "Story",
   "line": "Someone told me he hit a million a month in euros watching my free content and never bought a thing, because the free co...",
   "url": "https://www.instagram.com/reel/DctrnHJD6IP/"
  },
  {
   "x": 2.7,
   "views": 12400,
   "date": "3 Dec 26",
   "topic": "AI agents and workflows",
   "fmt": "Principle",
   "line": "Connecting AI to your ad account the wrong way can get that account flagged or even banned.",
   "url": "https://www.instagram.com/reel/DgfnhcuKMua/"
  }
 ],
 "Mindset and operator habits": [
  {
   "x": 6.0,
   "views": 46434,
   "date": "20 Aug 26",
   "topic": "Why scale now",
   "fmt": "Story",
   "line": "Eight grand a month feels stable right up until something costs five thousand dollars on a day you weren't expecting it.",
   "url": "https://www.instagram.com/reel/DcRMnijCbyz/"
  },
  {
   "x": 5.1,
   "views": 36114,
   "date": "15 Dec 26",
   "topic": "Money and investing",
   "fmt": "Story",
   "line": "The expenses it takes to build a big business scare most people off before they ever get there.",
   "url": "https://www.instagram.com/reel/Dg-hBpgzQyI/"
  },
  {
   "x": 4.8,
   "views": 42282,
   "date": "16 Nov 26",
   "topic": "Motivation and discipline",
   "fmt": "Principle",
   "line": "I’m back - let’s get richer",
   "url": "https://www.instagram.com/reel/DfzsZkrxXA5/"
  },
  {
   "x": 4.8,
   "views": 19536,
   "date": "1 Dec 26",
   "topic": "Money and investing",
   "fmt": "Principle",
   "line": "Making $100K to $300K a month doesn’t automatically mean you’re wealthy.",
   "url": "https://www.instagram.com/reel/DgaXBV3y1AT/"
  },
  {
   "x": 4.4,
   "views": 24869,
   "date": "8 Dec 26",
   "topic": "Money and investing",
   "fmt": "Principle",
   "line": "At $100K to $300K a month, life gets a lot better.",
   "url": "https://www.instagram.com/reel/DgsYoYtB5iC/"
  },
  {
   "x": 3.4,
   "views": 26375,
   "date": "30 Oct 26",
   "topic": "Getting outside diagnosis",
   "fmt": "Principle",
   "line": "The fastest way to get results from a mentor is to stop fighting the process.",
   "url": "https://www.instagram.com/reel/DfILRUPDNuF/"
  },
  {
   "x": 3.0,
   "views": 31894,
   "date": "26 Aug 26",
   "topic": "Money and investing",
   "fmt": "Story",
   "line": "A founder told me he dropped 50 grand on a watch and made the call in two days.",
   "url": "https://www.instagram.com/reel/Dcgl_tGH9zT/"
  },
  {
   "x": 3.0,
   "views": 28336,
   "date": "4 Sep 26",
   "topic": "Why scale now",
   "fmt": "Principle",
   "line": "A mature oak with a 60 to 70 foot canopy runs somewhere between 50 and 100 grand, and the average lands around 75K.",
   "url": "https://www.instagram.com/reel/Dc4TY1WjTlg/"
  }
 ],
 "Offer, pricing and messaging": [
  {
   "x": 7.0,
   "views": 39402,
   "date": "19 Aug 26",
   "topic": "Churn and retention",
   "fmt": "Principle",
   "line": "Five attributes keep clients long term, and the first three do most of the work.",
   "url": "https://www.instagram.com/reel/DcPA_b5Fbl3/"
  },
  {
   "x": 3.7,
   "views": 20915,
   "date": "9 Oct 26",
   "topic": "Who it is for",
   "fmt": "Principle",
   "line": "Selling to wealthy buyers and selling to the mass market are two completely different businesses.",
   "url": "https://www.instagram.com/reel/DeSUX1aiEEt/"
  },
  {
   "x": 3.6,
   "views": 20415,
   "date": "16 Sep 26",
   "topic": "Who it is for",
   "fmt": "Principle",
   "line": "Most people think a personal brand should squeeze every possible dollar out of every possible buyer.",
   "url": "https://www.instagram.com/reel/DdXGITgCX2_/"
  },
  {
   "x": 3.5,
   "views": 15237,
   "date": "17 Aug 26",
   "topic": "Offer strength",
   "fmt": "Principle",
   "line": "There are experts saying certain call funnel numbers just aren't achievable anymore.",
   "url": "https://www.instagram.com/reel/DcJUE19mJ4v/"
  },
  {
   "x": 3.0,
   "views": 18323,
   "date": "30 Sep 26",
   "topic": "Messaging to pain",
   "fmt": "Principle",
   "line": "Your ideal buyer should read your copy and feel like it was written by someone who operates at their level.",
   "url": "https://www.instagram.com/reel/Dd7JMBzjKSo/"
  },
  {
   "x": 2.8,
   "views": 11761,
   "date": "27 Nov 26",
   "topic": "Churn and retention",
   "fmt": "Story",
   "line": "One of my team members had about two dozen empty energy drink cans stacked on his desk.",
   "url": "https://www.instagram.com/reel/DgQD2CBNxTp/"
  },
  {
   "x": 2.6,
   "views": 13209,
   "date": "18 Aug 26",
   "topic": "Who it is for",
   "fmt": "Principle",
   "line": "Your show rate isn't a show rate problem.",
   "url": "https://www.instagram.com/reel/DcMXrmxAD5i/"
  },
  {
   "x": 2.5,
   "views": 10699,
   "date": "14 Aug 26",
   "topic": "Offer strength",
   "fmt": "Principle",
   "line": "Most people sell to cold traffic with the exact same offer they built for a warm audience, and then wonder why the numbe...",
   "url": "https://www.instagram.com/reel/DcBsbWNio94/"
  }
 ],
 "Funnels": [
  {
   "x": 4.4,
   "views": 19750,
   "date": "21 Jul 26",
   "topic": "Show rates and confirmation",
   "fmt": "Story",
   "line": "75% show rate.",
   "url": "https://www.instagram.com/reel/DbD8vGwgaVX/"
  },
  {
   "x": 3.9,
   "views": 26616,
   "date": "11 Sep 26",
   "topic": "Reputation and proof",
   "fmt": "Principle",
   "line": "Assume every lead is going to research you between booking and showing.",
   "url": "https://www.instagram.com/reel/DdJr2c4iOQI/"
  },
  {
   "x": 3.7,
   "views": 32977,
   "date": "16 Oct 26",
   "topic": "Call funnel and VSL",
   "fmt": "Story",
   "line": "I ran the same sales page for years.",
   "url": "https://www.instagram.com/reel/Dej6VwXgPLt/"
  },
  {
   "x": 2.9,
   "views": 13527,
   "date": "20 Jul 26",
   "topic": "Show rates and confirmation",
   "fmt": "Principle",
   "line": "Everyone's fighting for more registrations when the real leverage is what happens the second after they register.",
   "url": "https://www.instagram.com/reel/DbBNmtoD-u4/"
  },
  {
   "x": 2.9,
   "views": 17604,
   "date": "16 Sep 26",
   "topic": "Call funnel and VSL",
   "fmt": "Principle",
   "line": "If nobody's pressing play on your VSL, the video probably isn't the problem.",
   "url": "https://www.instagram.com/reel/DdWqrutCoeW/"
  },
  {
   "x": 2.7,
   "views": 11155,
   "date": "23 Jul 26",
   "topic": "Show rates and confirmation",
   "fmt": "Principle",
   "line": "If your confirmation process depends on someone answering the phone, your show rate was decided before you ever dialed.",
   "url": "https://www.instagram.com/reel/DbJGUE0Dubo/"
  },
  {
   "x": 2.4,
   "views": 19283,
   "date": "21 Aug 26",
   "topic": "Webinar presenting and close",
   "fmt": "Principle",
   "line": "Three things have to be fixed before you run another webinar.",
   "url": "https://www.instagram.com/reel/DcTnKnbCnG6/"
  },
  {
   "x": 2.4,
   "views": 10029,
   "date": "26 Nov 26",
   "topic": "Reputation and proof",
   "fmt": "Principle",
   "line": "Most people load their pages with cherry picked testimonials, so prospects assume they’re fake or that only the winners ...",
   "url": "https://www.instagram.com/reel/DgN6fl3Nv7L/"
  }
 ],
 "Paid ads and creative": [
  {
   "x": 5.2,
   "views": 28906,
   "date": "12 Oct 26",
   "topic": "Meta platform knowledge",
   "fmt": "Story",
   "line": "A business doing $6 million a month was on the edge of collapse.",
   "url": "https://www.instagram.com/reel/DeZnD_Xk5wC/"
  },
  {
   "x": 3.8,
   "views": 13724,
   "date": "7 Aug 26",
   "topic": "Scaling trough",
   "fmt": "Principle",
   "line": "There is a trough between where you are and where you want to be.",
   "url": "https://www.instagram.com/reel/DbvztqcCa65/"
  },
  {
   "x": 2.8,
   "views": 16238,
   "date": "17 Sep 26",
   "topic": "Creative testing and formats",
   "fmt": "Principle",
   "line": "If the wrong people keep coming through your funnel, your offer probably isn't the issue.",
   "url": "https://www.instagram.com/reel/DdZPiLhjIfY/"
  },
  {
   "x": 2.7,
   "views": 12555,
   "date": "18 Aug 26",
   "topic": "Ad fatigue and hooks",
   "fmt": "Principle",
   "line": "Ad fatigue will take you apart if you can't read it.",
   "url": "https://www.instagram.com/reel/DcMGmJijhds/"
  },
  {
   "x": 2.3,
   "views": 13603,
   "date": "14 Sep 26",
   "topic": "Scaling trough",
   "fmt": "Principle",
   "line": "Stopping your ad spend before the money comes back is the same as putting a down payment on a fixer upper and walking aw...",
   "url": "https://www.instagram.com/reel/DdRhD--DN9q/"
  },
  {
   "x": 2.3,
   "views": 18800,
   "date": "2 Jul 26",
   "topic": "Meta platform knowledge",
   "fmt": "Principle",
   "line": "Meta doesn't just track clicks.",
   "url": "https://www.instagram.com/reel/DaTPXMigqmD/"
  },
  {
   "x": 2.3,
   "views": 8117,
   "date": "3 Aug 26",
   "topic": "Meta platform knowledge",
   "fmt": "Principle",
   "line": "Meta Andromeda is already old news.",
   "url": "https://www.instagram.com/reel/DblXr9mG9M_/"
  },
  {
   "x": 1.9,
   "views": 13097,
   "date": "6 Oct 26",
   "topic": "Pixel conditioning and targeting",
   "fmt": "Principle",
   "line": "If most of the leads coming through your ads are unqualified, paid traffic is actually one of the fastest things to corr...",
   "url": "https://www.instagram.com/reel/DeKKfG3lCAL/"
  }
 ],
 "Sales team and closing": [
  {
   "x": 1.9,
   "views": 6818,
   "date": "30 Jul 26",
   "topic": "Closer hiring and capacity",
   "fmt": "Principle",
   "line": "Hiring closers isn't just about appeal to get them in the door.",
   "url": "https://www.instagram.com/reel/Dba9lYADFXi/"
  },
  {
   "x": 1.8,
   "views": 6569,
   "date": "31 Jul 26",
   "topic": "Sales call skills",
   "fmt": "Principle",
   "line": "If your closers refuse to follow up, refuse to chase, and won't make an offer unless the lead basically begs to buy, the...",
   "url": "https://www.instagram.com/reel/DbdigqRDOcc/"
  },
  {
   "x": 1.6,
   "views": 6225,
   "date": "28 Jul 26",
   "topic": "Educating cold leads on calls",
   "fmt": "Principle",
   "line": "When your closers say the leads are showing up cold, what they usually mean is the leads are showing up with no trust bu...",
   "url": "https://www.instagram.com/reel/DbV0T1lCuZy/"
  },
  {
   "x": 1.4,
   "views": 12602,
   "date": "3 Sep 26",
   "topic": "Educating cold leads on calls",
   "fmt": "Principle",
   "line": "A call funnel brings you a lead who still needs educating, and most companies dump that entire job on the closer.",
   "url": "https://www.instagram.com/reel/Dc1aDCyjaEc/"
  },
  {
   "x": 1.4,
   "views": 9126,
   "date": "5 Oct 26",
   "topic": "Sales team management",
   "fmt": "Principle",
   "line": "Running a real sales organization is one of the most important skills for taking a business to serious revenue, and almo...",
   "url": "https://www.instagram.com/reel/DeHzeYCjR27/"
  },
  {
   "x": 1.3,
   "views": 9699,
   "date": "31 Aug 26",
   "topic": "Closer hiring and capacity",
   "fmt": "Principle",
   "line": "The top 1% of closers are not looking at job boards.",
   "url": "https://www.instagram.com/reel/Dctd2zsie_4/"
  },
  {
   "x": 1.2,
   "views": 9241,
   "date": "6 Jul 26",
   "topic": "Educating cold leads on calls",
   "fmt": "Principle",
   "line": "Your closers are frustrated that leads didn't watch the VSL.",
   "url": "https://www.instagram.com/reel/DadYOaFj2o6/"
  },
  {
   "x": 1.2,
   "views": 4622,
   "date": "27 Jul 26",
   "topic": "Sales call skills",
   "fmt": "Principle",
   "line": "Prospects never show their real hand on a call.",
   "url": "https://www.instagram.com/reel/DbTPRFXmzgu/"
  }
 ]
};

type Row = [string, number, string, string, number];
type Opp = { title: string; stat: string; rows?: Row[]; posts: Post[] };
/* [label, posts, median x, share above 2 x, posts above 3 x] */
type Theme = { title: string; what: string; stat: string; posts: Post[] };
/* Themes of every post above 2 x, read by hand from the captions (jeremy_themes.py). */
const THEMES: Theme[] = [
 {
  "title": "His own business, real numbers",
  "what": "How his own team, prices, revenue, margins and tests actually run.",
  "stat": "16 posts - 7 above 3 x",
  "posts": [
   {
    "x": 10.9,
    "views": 83681,
    "date": "16 Oct 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "Before any tweet or clip goes out, two people on my team have to approve it.",
    "url": "https://www.instagram.com/reel/Dejzvu-jz8k/"
   },
   {
    "x": 5.2,
    "views": 41976,
    "date": "4 Nov 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "Last time I explained my two-step content approval process, and people loved it.",
    "url": "https://www.instagram.com/reel/DfU8ZhrE_DQ/"
   },
   {
    "x": 5.1,
    "views": 36114,
    "date": "15 Dec 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "The expenses it takes to build a big business scare most people off before they ever get there.",
    "url": "https://www.instagram.com/reel/Dg-hBpgzQyI/"
   },
   {
    "x": 3.8,
    "views": 14135,
    "date": "30 Nov 26",
    "topic": "His own business, real numbers",
    "fmt": "Principle",
    "line": "When we built JeremyAi, an AI clone of me, we made it agentic so it could go out and actually do things.",
    "url": "https://www.instagram.com/reel/DgX5GaWq8cf/"
   },
   {
    "x": 3.8,
    "views": 33145,
    "date": "18 Nov 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "The goal of an AI setter is simple: give your list real value, then make a contextual pitch at the right moment.",
    "url": "https://www.instagram.com/reel/Df4_i0yPOP9/"
   },
   {
    "x": 3.6,
    "views": 39204,
    "date": "16 Oct 26",
    "topic": "His own business, real numbers",
    "fmt": "Principle",
    "line": "$50K a month sounds like you’ve made it.",
    "url": "https://www.instagram.com/reel/DekBXA0ETcN/"
   },
   {
    "x": 3.4,
    "views": 21840,
    "date": "19 Aug 26",
    "topic": "His own business, real numbers",
    "fmt": "Principle",
    "line": "Jeremy AI crossed $150,000 a month in recurring revenue, roughly $1.7 million annualized, from a product that launched i...",
    "url": "https://www.instagram.com/reel/DcPHXMWD_i_/"
   },
   {
    "x": 2.9,
    "views": 21249,
    "date": "15 Oct 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "For 30 days I ignored every organic rule I was ever taught.",
    "url": "https://www.instagram.com/reel/DehVyUDjISU/"
   },
   {
    "x": 2.5,
    "views": 21886,
    "date": "17 Nov 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "Some of the biggest players in AI are talking about how computing power should be allocated across the world.",
    "url": "https://www.instagram.com/reel/Df2T7i9HN9B/"
   },
   {
    "x": 2.4,
    "views": 14315,
    "date": "13 Oct 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "Over the past stretch, my team pushed every platform hard.",
    "url": "https://www.instagram.com/reel/DecMIKhDUnq/"
   },
   {
    "x": 2.4,
    "views": 10892,
    "date": "17 Jul 26",
    "topic": "His own business, real numbers",
    "fmt": "Principle",
    "line": "We priced it to attract serious operators, not bargain hunters.",
    "url": "https://www.instagram.com/reel/Da5z6imDwtD/"
   },
   {
    "x": 2.4,
    "views": 17589,
    "date": "30 Oct 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "In 2025, my education company hit $10 million in cash collected.",
    "url": "https://www.instagram.com/reel/DfH9oWJDzL0/"
   },
   {
    "x": 2.3,
    "views": 18175,
    "date": "11 Nov 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "How fast you fix a problem in your business comes down to one thing: your reasons.",
    "url": "https://www.instagram.com/reel/DfnLtZuCfId/"
   },
   {
    "x": 2.3,
    "views": 17419,
    "date": "7 Oct 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "Inner Circle started at $1,500 a month.",
    "url": "https://www.instagram.com/reel/DeMohXaCF5H/"
   },
   {
    "x": 2.2,
    "views": 12447,
    "date": "8 Dec 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "I'm trying to cut my churn in half.",
    "url": "https://www.instagram.com/reel/DgsfZAIRyrD/"
   },
   {
    "x": 2.1,
    "views": 12233,
    "date": "18 Sep 26",
    "topic": "His own business, real numbers",
    "fmt": "Story",
    "line": "Posting more isn't a scaling strategy on its own.",
    "url": "https://www.instagram.com/reel/Ddb0PUplL0P/"
   }
  ]
 },
 {
  "title": "Personal moments and possessions",
  "what": "One line posts, cars, the office, his fitness, awards and event dates.",
  "stat": "16 posts - 5 above 3 x",
  "posts": [
   {
    "x": 8.3,
    "views": 70369,
    "date": "15 Nov 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "I’m under attack lol",
    "url": "https://www.instagram.com/reel/DfxTrtfBw5M/"
   },
   {
    "x": 5.4,
    "views": 53985,
    "date": "22 Oct 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "Opening my $25M award!",
    "url": "https://www.instagram.com/reel/Dex-TVvxKpM/"
   },
   {
    "x": 4.8,
    "views": 42282,
    "date": "16 Nov 26",
    "topic": "Personal moments and possessions",
    "fmt": "Principle",
    "line": "I’m back - let’s get richer",
    "url": "https://www.instagram.com/reel/DfzsZkrxXA5/"
   },
   {
    "x": 3.7,
    "views": 26908,
    "date": "15 Oct 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "Quick fitness update.",
    "url": "https://www.instagram.com/reel/DehciKIlDQ8/"
   },
   {
    "x": 3.2,
    "views": 24513,
    "date": "22 Aug 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "POV you buy your first Rolls Royce Phantom",
    "url": "https://www.instagram.com/reel/DcUybEjR--A/"
   },
   {
    "x": 2.9,
    "views": 26991,
    "date": "27 Oct 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "Quick collection update.",
    "url": "https://www.instagram.com/reel/DfAc6EngZIY/"
   },
   {
    "x": 2.9,
    "views": 25544,
    "date": "8 Nov 26",
    "topic": "Personal moments and possessions",
    "fmt": "Principle",
    "line": "Get Richer",
    "url": "https://www.instagram.com/reel/DffRNfWxDEo/"
   },
   {
    "x": 2.8,
    "views": 17942,
    "date": "1 Oct 26",
    "topic": "Personal moments and possessions",
    "fmt": "Principle",
    "line": "Must get richer follow for more @jeremy",
    "url": "https://www.instagram.com/reel/Dd90301ivsM/"
   },
   {
    "x": 2.8,
    "views": 23648,
    "date": "13 Nov 26",
    "topic": "Personal moments and possessions",
    "fmt": "Principle",
    "line": "Make it happen",
    "url": "https://www.instagram.com/reel/Dfqq-2DRCqH/"
   },
   {
    "x": 2.6,
    "views": 23001,
    "date": "8 Nov 26",
    "topic": "Personal moments and possessions",
    "fmt": "Principle",
    "line": "Q1 Jeremy’s Inner Circle Mastermind Jan 16th and 17th 2027 ⭕",
    "url": "https://www.instagram.com/reel/Dfdk7tIRW1k/"
   },
   {
    "x": 2.5,
    "views": 17935,
    "date": "17 Dec 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "I’ll make sure we beat the editing team for that one boys",
    "url": "https://www.instagram.com/reel/DhCFtDUxDCB/"
   },
   {
    "x": 2.4,
    "views": 14362,
    "date": "13 Oct 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "Most people have seen the megalodon on the side of my office, but few have seen the whole story the building tells.",
    "url": "https://www.instagram.com/reel/DecS64wAZr1/"
   },
   {
    "x": 2.4,
    "views": 15347,
    "date": "14 Oct 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "Owning a commercial building comes with problems nobody warns you about.",
    "url": "https://www.instagram.com/reel/Dee-pcLCG0z/"
   },
   {
    "x": 2.3,
    "views": 13900,
    "date": "3 Oct 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "Megalodon Marketing HQ",
    "url": "https://www.instagram.com/reel/DeDKYDox2ht/"
   },
   {
    "x": 2.2,
    "views": 12408,
    "date": "9 Oct 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "Q4 Jeremy’s Inner Circle Mastermind ⭕",
    "url": "https://www.instagram.com/reel/DeSoFwgx3fM/"
   },
   {
    "x": 2.1,
    "views": 13206,
    "date": "8 Oct 26",
    "topic": "Personal moments and possessions",
    "fmt": "Story",
    "line": "Why pinball?",
    "url": "https://www.instagram.com/reel/DePbQPMx471/"
   }
  ]
 },
 {
  "title": "A real founder or member, with the number",
  "what": "A specific person, their revenue or result, and what changed.",
  "stat": "15 posts - 9 above 3 x",
  "posts": [
   {
    "x": 6.6,
    "views": 46323,
    "date": "18 Dec 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "This founder is doing about $200K to $250K a month in the Spanish-speaking market without any sales calls.",
    "url": "https://www.instagram.com/reel/DhGdLPGCiSB/"
   },
   {
    "x": 5.2,
    "views": 28906,
    "date": "12 Oct 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "A business doing $6 million a month was on the edge of collapse.",
    "url": "https://www.instagram.com/reel/DeZnD_Xk5wC/"
   },
   {
    "x": 4.5,
    "views": 22382,
    "date": "3 Dec 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "A member doing over $20M a year once told me he didn’t need help with tactics.",
    "url": "https://www.instagram.com/reel/Dgf8B9DToaq/"
   },
   {
    "x": 4.4,
    "views": 19750,
    "date": "21 Jul 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "75% show rate.",
    "url": "https://www.instagram.com/reel/DbD8vGwgaVX/"
   },
   {
    "x": 3.9,
    "views": 17153,
    "date": "2 Dec 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "A member thought he had lost a $100K deal.",
    "url": "https://www.instagram.com/reel/Dgc76-yNIpv/"
   },
   {
    "x": 3.5,
    "views": 15237,
    "date": "17 Aug 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Principle",
    "line": "There are experts saying certain call funnel numbers just aren't achievable anymore.",
    "url": "https://www.instagram.com/reel/DcJUE19mJ4v/"
   },
   {
    "x": 3.4,
    "views": 41954,
    "date": "16 Oct 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "I sat down with a founder doing $400K a month who wants to hit $1M a month in 60 days.",
    "url": "https://www.instagram.com/reel/DekINuXCYqf/"
   },
   {
    "x": 3.3,
    "views": 18526,
    "date": "13 Oct 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "You can’t show up as your best self in your business while you’re running on defeat.",
    "url": "https://www.instagram.com/reel/DecFOt8DAXn/"
   },
   {
    "x": 3.1,
    "views": 25617,
    "date": "3 Nov 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "The richest member of Inner Circle, doing $12 million a month, checks his Trustpilot reviews every day the way most peop...",
    "url": "https://www.instagram.com/reel/DfSlVl8j23f/"
   },
   {
    "x": 2.8,
    "views": 26062,
    "date": "25 Aug 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "A founder doing 3 to 400K a month sat down with me in Miami and admitted he was stalled with no clear reasons why.",
    "url": "https://www.instagram.com/reel/Dcd6PFjH9rq/"
   },
   {
    "x": 2.5,
    "views": 13986,
    "date": "7 Dec 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "Two members of my Inner Circle just made the top 10 of Australia’s fastest growing companies, at number 7 and number 8.",
    "url": "https://www.instagram.com/reel/Dgpz5SGSGWC/"
   },
   {
    "x": 2.4,
    "views": 20729,
    "date": "6 Nov 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "A founder I spoke with went from $80K to $100K to $240K in 90 days, and then asked me whether he should move into a new ...",
    "url": "https://www.instagram.com/reel/DfaapEFgsgO/"
   },
   {
    "x": 2.2,
    "views": 12853,
    "date": "23 Sep 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "One of our clients runs a cold paid ads call funnel on a 22,000 dollar offer and holds a show rate above 75% with a clos...",
    "url": "https://www.instagram.com/reel/DdolfaqjGHk/"
   },
   {
    "x": 2.1,
    "views": 11947,
    "date": "17 Sep 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "Content is worth filming at every stage of business.",
    "url": "https://www.instagram.com/reel/DdZIyb2jNN3/"
   },
   {
    "x": 2.0,
    "views": 17211,
    "date": "3 Sep 26",
    "topic": "A real founder or member, with the number",
    "fmt": "Story",
    "line": "Ask yourself how often you say you want to get richer.",
    "url": "https://www.instagram.com/reel/Dc1TNLZCSL3/"
   }
  ]
 },
 {
  "title": "One fix for one funnel step",
  "what": "A single page, video, message or rule for one step: show rate, sales page, proof, opt in, webinar.",
  "stat": "12 posts - 2 above 3 x",
  "posts": [
   {
    "x": 3.9,
    "views": 26616,
    "date": "11 Sep 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "Assume every lead is going to research you between booking and showing.",
    "url": "https://www.instagram.com/reel/DdJr2c4iOQI/"
   },
   {
    "x": 3.7,
    "views": 32977,
    "date": "16 Oct 26",
    "topic": "One fix for one funnel step",
    "fmt": "Story",
    "line": "I ran the same sales page for years.",
    "url": "https://www.instagram.com/reel/Dej6VwXgPLt/"
   },
   {
    "x": 2.9,
    "views": 13527,
    "date": "20 Jul 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "Everyone's fighting for more registrations when the real leverage is what happens the second after they register.",
    "url": "https://www.instagram.com/reel/DbBNmtoD-u4/"
   },
   {
    "x": 2.9,
    "views": 17604,
    "date": "16 Sep 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "If nobody's pressing play on your VSL, the video probably isn't the problem.",
    "url": "https://www.instagram.com/reel/DdWqrutCoeW/"
   },
   {
    "x": 2.7,
    "views": 11155,
    "date": "23 Jul 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "If your confirmation process depends on someone answering the phone, your show rate was decided before you ever dialed.",
    "url": "https://www.instagram.com/reel/DbJGUE0Dubo/"
   },
   {
    "x": 2.5,
    "views": 14321,
    "date": "9 Dec 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "I’m strongly in favor of showing your price upfront, especially when you sell to wealthy buyers.",
    "url": "https://www.instagram.com/reel/DgvY2h5htsM/"
   },
   {
    "x": 2.4,
    "views": 19283,
    "date": "21 Aug 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "Three things have to be fixed before you run another webinar.",
    "url": "https://www.instagram.com/reel/DcTnKnbCnG6/"
   },
   {
    "x": 2.4,
    "views": 10029,
    "date": "26 Nov 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "Most people load their pages with cherry picked testimonials, so prospects assume they’re fake or that only the winners ...",
    "url": "https://www.instagram.com/reel/DgN6fl3Nv7L/"
   },
   {
    "x": 2.4,
    "views": 12320,
    "date": "19 Aug 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "Five things every high performing webinar does that most people skip.",
    "url": "https://www.instagram.com/reel/DcOdi-Un5F8/"
   },
   {
    "x": 2.4,
    "views": 21255,
    "date": "19 Nov 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "If prospects are finding negative reviews about you before a sales call, don’t hope they skip them.",
    "url": "https://www.instagram.com/reel/Df7rRuDi8JO/"
   },
   {
    "x": 2.3,
    "views": 19775,
    "date": "16 Nov 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "Making people opt in before they can see your offer could be pushing your best buyers away.",
    "url": "https://www.instagram.com/reel/Df0DtHCgXZ5/"
   },
   {
    "x": 2.2,
    "views": 12128,
    "date": "24 Sep 26",
    "topic": "One fix for one funnel step",
    "fmt": "Principle",
    "line": "Nobody is watching your VSL start to finish.",
    "url": "https://www.instagram.com/reel/DdrJxWqDhsO/"
   }
  ]
 },
 {
  "title": "The $100K to $300K a month founder",
  "what": "Calls out one revenue band by name: what wealth, workload and the next level look like there.",
  "stat": "11 posts - 6 above 3 x",
  "posts": [
   {
    "x": 4.8,
    "views": 19536,
    "date": "1 Dec 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Principle",
    "line": "Making $100K to $300K a month doesn’t automatically mean you’re wealthy.",
    "url": "https://www.instagram.com/reel/DgaXBV3y1AT/"
   },
   {
    "x": 4.4,
    "views": 24869,
    "date": "8 Dec 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Principle",
    "line": "At $100K to $300K a month, life gets a lot better.",
    "url": "https://www.instagram.com/reel/DgsYoYtB5iC/"
   },
   {
    "x": 4.0,
    "views": 23119,
    "date": "14 Oct 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Principle",
    "line": "Businesses doing $100K to $300K a month tend to overcomplicate everything about getting to the next level.",
    "url": "https://www.instagram.com/reel/Deew2mPFlRH/"
   },
   {
    "x": 3.7,
    "views": 26640,
    "date": "11 Dec 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Story",
    "line": "I can often tell how much a business makes just from how the founder talks.",
    "url": "https://www.instagram.com/reel/Dg0Ury1lTAP/"
   },
   {
    "x": 3.2,
    "views": 19344,
    "date": "15 Sep 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Principle",
    "line": "Between 100K and 300K a month, everything feels harder than it should.",
    "url": "https://www.instagram.com/reel/DdUF3YFjX0z/"
   },
   {
    "x": 3.0,
    "views": 31894,
    "date": "26 Aug 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Story",
    "line": "A founder told me he dropped 50 grand on a watch and made the call in two days.",
    "url": "https://www.instagram.com/reel/Dcgl_tGH9zT/"
   },
   {
    "x": 2.9,
    "views": 28561,
    "date": "20 Oct 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Principle",
    "line": "What got you to $100K to $300K a month usually won’t get you much further.",
    "url": "https://www.instagram.com/reel/DeupJUQCDt9/"
   },
   {
    "x": 2.7,
    "views": 26997,
    "date": "20 Oct 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Principle",
    "line": "When you feel like slacking off or coasting through the day, remind yourself why you’re doing this.",
    "url": "https://www.instagram.com/reel/DeuUhUOn1zU/"
   },
   {
    "x": 2.6,
    "views": 13834,
    "date": "25 Sep 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Principle",
    "line": "The pattern I see most often in the 100 to 300K a month range is people who genuinely feel busy, engaged, and overwhelme...",
    "url": "https://www.instagram.com/reel/Ddt129ODKq0/"
   },
   {
    "x": 2.5,
    "views": 14411,
    "date": "29 Sep 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Principle",
    "line": "There’s a point where making more money stops being about buying more stuff.",
    "url": "https://www.instagram.com/reel/Dd4PzWBjmT1/"
   },
   {
    "x": 2.2,
    "views": 11713,
    "date": "4 Dec 26",
    "topic": "The $100K to $300K a month founder",
    "fmt": "Principle",
    "line": "Some of my staff are wealthier than founders I coach who make $100K to $300K a month.",
    "url": "https://www.instagram.com/reel/DgiMQAdta5k/"
   }
  ]
 },
 {
  "title": "Rules for scaling",
  "what": "Why returns dip before they grow, trusting a mentor, filming everywhere, fixing the bottleneck you cannot see.",
  "stat": "10 posts - 4 above 3 x",
  "posts": [
   {
    "x": 3.8,
    "views": 13724,
    "date": "7 Aug 26",
    "topic": "Rules for scaling",
    "fmt": "Principle",
    "line": "There is a trough between where you are and where you want to be.",
    "url": "https://www.instagram.com/reel/DbvztqcCa65/"
   },
   {
    "x": 3.4,
    "views": 26375,
    "date": "30 Oct 26",
    "topic": "Rules for scaling",
    "fmt": "Principle",
    "line": "The fastest way to get results from a mentor is to stop fighting the process.",
    "url": "https://www.instagram.com/reel/DfILRUPDNuF/"
   },
   {
    "x": 3.3,
    "views": 23457,
    "date": "31 Aug 26",
    "topic": "Rules for scaling",
    "fmt": "Story",
    "line": "Someone told me he hit a million a month in euros watching my free content and never bought a thing, because the free co...",
    "url": "https://www.instagram.com/reel/DctrnHJD6IP/"
   },
   {
    "x": 3.3,
    "views": 22296,
    "date": "6 Oct 26",
    "topic": "Rules for scaling",
    "fmt": "Principle",
    "line": "Doing what works even when you don't enjoy it is one of the most underrated traits in business.",
    "url": "https://www.instagram.com/reel/DeKfFMXASyu/"
   },
   {
    "x": 2.7,
    "views": 12555,
    "date": "18 Aug 26",
    "topic": "Rules for scaling",
    "fmt": "Principle",
    "line": "Ad fatigue will take you apart if you can't read it.",
    "url": "https://www.instagram.com/reel/DcMGmJijhds/"
   },
   {
    "x": 2.5,
    "views": 16327,
    "date": "10 Dec 26",
    "topic": "Rules for scaling",
    "fmt": "Principle",
    "line": "If you run a personal brand and want to take your face out of the business, think hard before you do it.",
    "url": "https://www.instagram.com/reel/Dgx9nm_hNiz/"
   },
   {
    "x": 2.2,
    "views": 23329,
    "date": "27 Aug 26",
    "topic": "Rules for scaling",
    "fmt": "Principle",
    "line": "Ask yourself what the real block is.",
    "url": "https://www.instagram.com/reel/DcjYdBljbHw/"
   },
   {
    "x": 2.2,
    "views": 12682,
    "date": "13 Oct 26",
    "topic": "Rules for scaling",
    "fmt": "Principle",
    "line": "The real sales process for a high ticket offer doesn’t happen only on the call.",
    "url": "https://www.instagram.com/reel/DecniIDCLJ2/"
   },
   {
    "x": 2.2,
    "views": 8985,
    "date": "14 Aug 26",
    "topic": "Rules for scaling",
    "fmt": "Principle",
    "line": "You can be completely convinced you need one thing and be looking at the exact wrong part of the business.",
    "url": "https://www.instagram.com/reel/DcBli7fna4d/"
   },
   {
    "x": 2.1,
    "views": 12775,
    "date": "10 Dec 26",
    "topic": "Rules for scaling",
    "fmt": "Principle",
    "line": "Your audience notices sameness before they notice your message.",
    "url": "https://www.instagram.com/reel/Dgx2zRrhQTj/"
   }
  ]
 },
 {
  "title": "Inside knowledge of Meta and AI",
  "what": "What Meta tracks, how AI should run ads and sales calls, and what gets an account banned.",
  "stat": "8 posts - 0 above 3 x",
  "posts": [
   {
    "x": 2.7,
    "views": 12400,
    "date": "3 Dec 26",
    "topic": "Inside knowledge of Meta and AI",
    "fmt": "Principle",
    "line": "Connecting AI to your ad account the wrong way can get that account flagged or even banned.",
    "url": "https://www.instagram.com/reel/DgfnhcuKMua/"
   },
   {
    "x": 2.5,
    "views": 9237,
    "date": "7 Aug 26",
    "topic": "Inside knowledge of Meta and AI",
    "fmt": "Principle",
    "line": "Fast answers are cheap.",
    "url": "https://www.instagram.com/reel/Dbv5LeulkmF/"
   },
   {
    "x": 2.3,
    "views": 10388,
    "date": "17 Aug 26",
    "topic": "Inside knowledge of Meta and AI",
    "fmt": "Principle",
    "line": "Generic AI gives you generic answers because it doesn't know your business.",
    "url": "https://www.instagram.com/reel/DcJho7NDaGT/"
   },
   {
    "x": 2.3,
    "views": 18800,
    "date": "2 Jul 26",
    "topic": "Inside knowledge of Meta and AI",
    "fmt": "Principle",
    "line": "Meta doesn't just track clicks.",
    "url": "https://www.instagram.com/reel/DaTPXMigqmD/"
   },
   {
    "x": 2.3,
    "views": 8117,
    "date": "3 Aug 26",
    "topic": "Inside knowledge of Meta and AI",
    "fmt": "Principle",
    "line": "Meta Andromeda is already old news.",
    "url": "https://www.instagram.com/reel/DblXr9mG9M_/"
   },
   {
    "x": 2.2,
    "views": 7903,
    "date": "4 Aug 26",
    "topic": "Inside knowledge of Meta and AI",
    "fmt": "Principle",
    "line": "If you're still doing your marketing the old way, you're leaving an enormous amount on the table.",
    "url": "https://www.instagram.com/reel/Dbn8fZlknmm/"
   },
   {
    "x": 2.2,
    "views": 8271,
    "date": "10 Aug 26",
    "topic": "Inside knowledge of Meta and AI",
    "fmt": "Principle",
    "line": "If you are still listening to sales calls yourself, you are burning a couple hundred hours a year on work an agent can d...",
    "url": "https://www.instagram.com/reel/Db3ZBe-jaUe/"
   },
   {
    "x": 2.1,
    "views": 9203,
    "date": "1 Dec 26",
    "topic": "Inside knowledge of Meta and AI",
    "fmt": "Principle",
    "line": "Should AI be running your Meta ads?",
    "url": "https://www.instagram.com/reel/Dgad6VShroe/"
   }
  ]
 },
 {
  "title": "Who to sell to and what to sell",
  "what": "Wealthy buyers vs the mass market, buyer types, offer stacks and messaging at the buyer's level.",
  "stat": "8 posts - 3 above 3 x",
  "posts": [
   {
    "x": 7.0,
    "views": 39402,
    "date": "19 Aug 26",
    "topic": "Who to sell to and what to sell",
    "fmt": "Principle",
    "line": "Five attributes keep clients long term, and the first three do most of the work.",
    "url": "https://www.instagram.com/reel/DcPA_b5Fbl3/"
   },
   {
    "x": 3.7,
    "views": 20915,
    "date": "9 Oct 26",
    "topic": "Who to sell to and what to sell",
    "fmt": "Principle",
    "line": "Selling to wealthy buyers and selling to the mass market are two completely different businesses.",
    "url": "https://www.instagram.com/reel/DeSUX1aiEEt/"
   },
   {
    "x": 3.6,
    "views": 20415,
    "date": "16 Sep 26",
    "topic": "Who to sell to and what to sell",
    "fmt": "Principle",
    "line": "Most people think a personal brand should squeeze every possible dollar out of every possible buyer.",
    "url": "https://www.instagram.com/reel/DdXGITgCX2_/"
   },
   {
    "x": 3.0,
    "views": 18323,
    "date": "30 Sep 26",
    "topic": "Who to sell to and what to sell",
    "fmt": "Principle",
    "line": "Your ideal buyer should read your copy and feel like it was written by someone who operates at their level.",
    "url": "https://www.instagram.com/reel/Dd7JMBzjKSo/"
   },
   {
    "x": 2.8,
    "views": 16238,
    "date": "17 Sep 26",
    "topic": "Who to sell to and what to sell",
    "fmt": "Principle",
    "line": "If the wrong people keep coming through your funnel, your offer probably isn't the issue.",
    "url": "https://www.instagram.com/reel/DdZPiLhjIfY/"
   },
   {
    "x": 2.6,
    "views": 13209,
    "date": "18 Aug 26",
    "topic": "Who to sell to and what to sell",
    "fmt": "Principle",
    "line": "Your show rate isn't a show rate problem.",
    "url": "https://www.instagram.com/reel/DcMXrmxAD5i/"
   },
   {
    "x": 2.5,
    "views": 10699,
    "date": "14 Aug 26",
    "topic": "Who to sell to and what to sell",
    "fmt": "Principle",
    "line": "Most people sell to cold traffic with the exact same offer they built for a warm audience, and then wonder why the numbe...",
    "url": "https://www.instagram.com/reel/DcBsbWNio94/"
   },
   {
    "x": 2.2,
    "views": 18619,
    "date": "2 Sep 26",
    "topic": "Who to sell to and what to sell",
    "fmt": "Principle",
    "line": "Weak offers usually solve one problem and stop there.",
    "url": "https://www.instagram.com/reel/DcyoRasCW9h/"
   }
  ]
 },
 {
  "title": "An everyday object with a price on it",
  "what": "A tree, a dog's surgery, energy drink cans, a fixer upper, groceries, a road rebuilt in days.",
  "stat": "7 posts - 1 above 3 x",
  "posts": [
   {
    "x": 6.0,
    "views": 46434,
    "date": "20 Aug 26",
    "topic": "An everyday object with a price on it",
    "fmt": "Story",
    "line": "Eight grand a month feels stable right up until something costs five thousand dollars on a day you weren't expecting it.",
    "url": "https://www.instagram.com/reel/DcRMnijCbyz/"
   },
   {
    "x": 3.0,
    "views": 28336,
    "date": "4 Sep 26",
    "topic": "An everyday object with a price on it",
    "fmt": "Principle",
    "line": "A mature oak with a 60 to 70 foot canopy runs somewhere between 50 and 100 grand, and the average lands around 75K.",
    "url": "https://www.instagram.com/reel/Dc4TY1WjTlg/"
   },
   {
    "x": 2.8,
    "views": 11761,
    "date": "27 Nov 26",
    "topic": "An everyday object with a price on it",
    "fmt": "Story",
    "line": "One of my team members had about two dozen empty energy drink cans stacked on his desk.",
    "url": "https://www.instagram.com/reel/DgQD2CBNxTp/"
   },
   {
    "x": 2.6,
    "views": 15451,
    "date": "12 Oct 26",
    "topic": "An everyday object with a price on it",
    "fmt": "Story",
    "line": "Japan has rebuilt a collapsed road in a matter of days.",
    "url": "https://www.instagram.com/reel/DeZ098ejbmj/"
   },
   {
    "x": 2.3,
    "views": 13603,
    "date": "14 Sep 26",
    "topic": "An everyday object with a price on it",
    "fmt": "Principle",
    "line": "Stopping your ad spend before the money comes back is the same as putting a down payment on a fixer upper and walking aw...",
    "url": "https://www.instagram.com/reel/DdRhD--DN9q/"
   },
   {
    "x": 2.3,
    "views": 19886,
    "date": "13 Nov 26",
    "topic": "An everyday object with a price on it",
    "fmt": "Principle",
    "line": "If your price is too low, people won’t take you seriously.",
    "url": "https://www.instagram.com/reel/DfsOcSiGYPN/"
   },
   {
    "x": 2.1,
    "views": 23191,
    "date": "19 Oct 26",
    "topic": "An everyday object with a price on it",
    "fmt": "Principle",
    "line": "When something sounds overpriced, it’s usually because you can’t see everything that goes into it.",
    "url": "https://www.instagram.com/reel/Derh_GjGDCM/"
   }
  ]
 }
];
/* First line of the caption, all posts. Rows overlap: one post can match more than one. */
const OPEN_ROWS: Row[] = [
 [
  "Names a revenue band, like $100K to $300K a month",
  12,
  "2.85",
  "75%",
  5
 ],
 [
  "Starts with a person: a founder, a member, a client",
  18,
  "2.11",
  "50%",
  5
 ],
 [
  "A $ or revenue figure in the first line",
  52,
  "1.85",
  "46%",
  16
 ],
 [
  "Starts with I, My or We",
  23,
  "1.22",
  "39%",
  5
 ],
 [
  "A percentage anywhere in the caption",
  28,
  "1.24",
  "29%",
  6
 ],
 [
  "First line is a question",
  17,
  "1.04",
  "12%",
  0
 ],
 [
  "Starts with You or Your",
  85,
  "0.91",
  "9%",
  1
 ],
 [
  "All posts",
  590,
  "0.98",
  "17%",
  37
 ]
];
const OPEN_EX: Record<string, Post[]> = {
 "Names a revenue band, like $100K to $300K a month": [
  {
   "x": 6.6,
   "views": 46323,
   "date": "18 Dec 26",
   "topic": "Founder breakdowns",
   "fmt": "Story",
   "line": "This founder is doing about $200K to $250K a month in the Spanish-speaking market without any sales calls.",
   "url": "https://www.instagram.com/reel/DhGdLPGCiSB/"
  },
  {
   "x": 4.8,
   "views": 19536,
   "date": "1 Dec 26",
   "topic": "Money and investing",
   "fmt": "Principle",
   "line": "Making $100K to $300K a month doesn’t automatically mean you’re wealthy.",
   "url": "https://www.instagram.com/reel/DgaXBV3y1AT/"
  },
  {
   "x": 4.4,
   "views": 24869,
   "date": "8 Dec 26",
   "topic": "Money and investing",
   "fmt": "Principle",
   "line": "At $100K to $300K a month, life gets a lot better.",
   "url": "https://www.instagram.com/reel/DgsYoYtB5iC/"
  }
 ],
 "Starts with a person: a founder, a member, a client": [
  {
   "x": 6.6,
   "views": 46323,
   "date": "18 Dec 26",
   "topic": "Founder breakdowns",
   "fmt": "Story",
   "line": "This founder is doing about $200K to $250K a month in the Spanish-speaking market without any sales calls.",
   "url": "https://www.instagram.com/reel/DhGdLPGCiSB/"
  },
  {
   "x": 5.2,
   "views": 28906,
   "date": "12 Oct 26",
   "topic": "Meta platform knowledge",
   "fmt": "Story",
   "line": "A business doing $6 million a month was on the edge of collapse.",
   "url": "https://www.instagram.com/reel/DeZnD_Xk5wC/"
  },
  {
   "x": 4.5,
   "views": 22382,
   "date": "3 Dec 26",
   "topic": "Founder breakdowns",
   "fmt": "Story",
   "line": "A member doing over $20M a year once told me he didn’t need help with tactics.",
   "url": "https://www.instagram.com/reel/Dgf8B9DToaq/"
  }
 ],
 "A $ or revenue figure in the first line": [
  {
   "x": 6.6,
   "views": 46323,
   "date": "18 Dec 26",
   "topic": "Founder breakdowns",
   "fmt": "Story",
   "line": "This founder is doing about $200K to $250K a month in the Spanish-speaking market without any sales calls.",
   "url": "https://www.instagram.com/reel/DhGdLPGCiSB/"
  },
  {
   "x": 6.0,
   "views": 46434,
   "date": "20 Aug 26",
   "topic": "Why scale now",
   "fmt": "Story",
   "line": "Eight grand a month feels stable right up until something costs five thousand dollars on a day you weren't expecting it.",
   "url": "https://www.instagram.com/reel/DcRMnijCbyz/"
  },
  {
   "x": 5.4,
   "views": 53985,
   "date": "22 Oct 26",
   "topic": "Member results",
   "fmt": "Story",
   "line": "Opening my $25M award!",
   "url": "https://www.instagram.com/reel/Dex-TVvxKpM/"
  }
 ]
};
const KIND_ROWS: Row[] = [
 [
  "Story",
  132,
  "1.36",
  "33%",
  21
 ],
 [
  "Principle",
  458,
  "0.92",
  "13%",
  16
 ]
];
const MORE: Opp[] = [
 {
  "title": "Founder breakdowns",
  "stat": "9 posts - 67% above 2 x - 2.82x median",
  "posts": [
   {
    "x": 6.6,
    "views": 46323,
    "date": "18 Dec 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "This founder is doing about $200K to $250K a month in the Spanish-speaking market without any sales calls.",
    "url": "https://www.instagram.com/reel/DhGdLPGCiSB/"
   },
   {
    "x": 4.5,
    "views": 22382,
    "date": "3 Dec 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A member doing over $20M a year once told me he didn’t need help with tactics.",
    "url": "https://www.instagram.com/reel/Dgf8B9DToaq/"
   },
   {
    "x": 3.7,
    "views": 26640,
    "date": "11 Dec 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "I can often tell how much a business makes just from how the founder talks.",
    "url": "https://www.instagram.com/reel/Dg0Ury1lTAP/"
   },
   {
    "x": 3.4,
    "views": 41954,
    "date": "16 Oct 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "I sat down with a founder doing $400K a month who wants to hit $1M a month in 60 days.",
    "url": "https://www.instagram.com/reel/DekINuXCYqf/"
   }
  ]
 },
 {
  "title": "Inside the business",
  "stat": "5 posts - 60% above 2 x - 2.50x median",
  "posts": [
   {
    "x": 10.9,
    "views": 83681,
    "date": "16 Oct 26",
    "topic": "Inside the business",
    "fmt": "Story",
    "line": "Before any tweet or clip goes out, two people on my team have to approve it.",
    "url": "https://www.instagram.com/reel/Dejzvu-jz8k/"
   },
   {
    "x": 5.2,
    "views": 41976,
    "date": "4 Nov 26",
    "topic": "Inside the business",
    "fmt": "Story",
    "line": "Last time I explained my two-step content approval process, and people loved it.",
    "url": "https://www.instagram.com/reel/DfU8ZhrE_DQ/"
   },
   {
    "x": 2.5,
    "views": 21886,
    "date": "17 Nov 26",
    "topic": "Inside the business",
    "fmt": "Story",
    "line": "Some of the biggest players in AI are talking about how computing power should be allocated across the world.",
    "url": "https://www.instagram.com/reel/Df2T7i9HN9B/"
   },
   {
    "x": 0.9,
    "views": 5246,
    "date": "16 Sep 26",
    "topic": "Inside the business",
    "fmt": "Story",
    "line": "Simplifying doesn't mean shrinking your ambition.",
    "url": "https://www.instagram.com/reel/DdW4U4CAr3F/"
   }
  ]
 },
 {
  "title": "Churn and retention",
  "stat": "6 posts - 50% above 2 x - 1.66x median",
  "posts": [
   {
    "x": 7.0,
    "views": 39402,
    "date": "19 Aug 26",
    "topic": "Churn and retention",
    "fmt": "Principle",
    "line": "Five attributes keep clients long term, and the first three do most of the work.",
    "url": "https://www.instagram.com/reel/DcPA_b5Fbl3/"
   },
   {
    "x": 2.8,
    "views": 11761,
    "date": "27 Nov 26",
    "topic": "Churn and retention",
    "fmt": "Story",
    "line": "One of my team members had about two dozen empty energy drink cans stacked on his desk.",
    "url": "https://www.instagram.com/reel/DgQD2CBNxTp/"
   },
   {
    "x": 2.2,
    "views": 12447,
    "date": "8 Dec 26",
    "topic": "Churn and retention",
    "fmt": "Story",
    "line": "I'm trying to cut my churn in half.",
    "url": "https://www.instagram.com/reel/DgsfZAIRyrD/"
   },
   {
    "x": 1.1,
    "views": 8762,
    "date": "31 Aug 26",
    "topic": "Churn and retention",
    "fmt": "Principle",
    "line": "Churn is a delivery problem wearing a marketing costume.",
    "url": "https://www.instagram.com/reel/DctXA_eDV3h/"
   }
  ]
 },
 {
  "title": "Member results",
  "stat": "10 posts - 50% above 2 x - 1.87x median",
  "posts": [
   {
    "x": 5.4,
    "views": 53985,
    "date": "22 Oct 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "Opening my $25M award!",
    "url": "https://www.instagram.com/reel/Dex-TVvxKpM/"
   },
   {
    "x": 3.3,
    "views": 18526,
    "date": "13 Oct 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "You can’t show up as your best self in your business while you’re running on defeat.",
    "url": "https://www.instagram.com/reel/DecFOt8DAXn/"
   },
   {
    "x": 3.1,
    "views": 25617,
    "date": "3 Nov 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "The richest member of Inner Circle, doing $12 million a month, checks his Trustpilot reviews every day the way most peop...",
    "url": "https://www.instagram.com/reel/DfSlVl8j23f/"
   },
   {
    "x": 2.5,
    "views": 13986,
    "date": "7 Dec 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "Two members of my Inner Circle just made the top 10 of Australia’s fastest growing companies, at number 7 and number 8.",
    "url": "https://www.instagram.com/reel/Dgpz5SGSGWC/"
   }
  ]
 },
 {
  "title": "JeremyAi pricing and growth",
  "stat": "9 posts - 44% above 2 x - 1.72x median",
  "posts": [
   {
    "x": 3.6,
    "views": 39204,
    "date": "16 Oct 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Principle",
    "line": "$50K a month sounds like you’ve made it.",
    "url": "https://www.instagram.com/reel/DekBXA0ETcN/"
   },
   {
    "x": 3.4,
    "views": 21840,
    "date": "19 Aug 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Principle",
    "line": "Jeremy AI crossed $150,000 a month in recurring revenue, roughly $1.7 million annualized, from a product that launched i...",
    "url": "https://www.instagram.com/reel/DcPHXMWD_i_/"
   },
   {
    "x": 2.4,
    "views": 10892,
    "date": "17 Jul 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Principle",
    "line": "We priced it to attract serious operators, not bargain hunters.",
    "url": "https://www.instagram.com/reel/Da5z6imDwtD/"
   },
   {
    "x": 2.3,
    "views": 18175,
    "date": "11 Nov 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Story",
    "line": "How fast you fix a problem in your business comes down to one thing: your reasons.",
    "url": "https://www.instagram.com/reel/DfnLtZuCfId/"
   }
  ]
 },
 {
  "title": "Why scale now",
  "stat": "7 posts - 43% above 2 x - 1.95x median",
  "posts": [
   {
    "x": 6.0,
    "views": 46434,
    "date": "20 Aug 26",
    "topic": "Why scale now",
    "fmt": "Story",
    "line": "Eight grand a month feels stable right up until something costs five thousand dollars on a day you weren't expecting it.",
    "url": "https://www.instagram.com/reel/DcRMnijCbyz/"
   },
   {
    "x": 3.0,
    "views": 28336,
    "date": "4 Sep 26",
    "topic": "Why scale now",
    "fmt": "Principle",
    "line": "A mature oak with a 60 to 70 foot canopy runs somewhere between 50 and 100 grand, and the average lands around 75K.",
    "url": "https://www.instagram.com/reel/Dc4TY1WjTlg/"
   },
   {
    "x": 2.7,
    "views": 26997,
    "date": "20 Oct 26",
    "topic": "Why scale now",
    "fmt": "Principle",
    "line": "When you feel like slacking off or coasting through the day, remind yourself why you’re doing this.",
    "url": "https://www.instagram.com/reel/DeuUhUOn1zU/"
   },
   {
    "x": 2.0,
    "views": 12135,
    "date": "18 Sep 26",
    "topic": "Why scale now",
    "fmt": "Principle",
    "line": "The reason to build a business instead of taking a job is speed.",
    "url": "https://www.instagram.com/reel/DdcI2NWAILH/"
   }
  ]
 },
 {
  "title": "Money and investing",
  "stat": "17 posts - 41% above 2 x - 1.65x median",
  "posts": [
   {
    "x": 5.1,
    "views": 36114,
    "date": "15 Dec 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "The expenses it takes to build a big business scare most people off before they ever get there.",
    "url": "https://www.instagram.com/reel/Dg-hBpgzQyI/"
   },
   {
    "x": 4.8,
    "views": 19536,
    "date": "1 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "Making $100K to $300K a month doesn’t automatically mean you’re wealthy.",
    "url": "https://www.instagram.com/reel/DgaXBV3y1AT/"
   },
   {
    "x": 4.4,
    "views": 24869,
    "date": "8 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "At $100K to $300K a month, life gets a lot better.",
    "url": "https://www.instagram.com/reel/DgsYoYtB5iC/"
   },
   {
    "x": 3.0,
    "views": 31894,
    "date": "26 Aug 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "A founder told me he dropped 50 grand on a watch and made the call in two days.",
    "url": "https://www.instagram.com/reel/Dcgl_tGH9zT/"
   }
  ]
 },
 {
  "title": "Getting outside diagnosis",
  "stat": "5 posts - 40% above 2 x - 1.37x median",
  "posts": [
   {
    "x": 3.4,
    "views": 26375,
    "date": "30 Oct 26",
    "topic": "Getting outside diagnosis",
    "fmt": "Principle",
    "line": "The fastest way to get results from a mentor is to stop fighting the process.",
    "url": "https://www.instagram.com/reel/DfILRUPDNuF/"
   },
   {
    "x": 2.2,
    "views": 8985,
    "date": "14 Aug 26",
    "topic": "Getting outside diagnosis",
    "fmt": "Principle",
    "line": "You can be completely convinced you need one thing and be looking at the exact wrong part of the business.",
    "url": "https://www.instagram.com/reel/DcBli7fna4d/"
   },
   {
    "x": 1.4,
    "views": 5665,
    "date": "13 Aug 26",
    "topic": "Getting outside diagnosis",
    "fmt": "Principle",
    "line": "Marketing is not a set it and forget it skill.",
    "url": "https://www.instagram.com/reel/Db_HmN5D-VC/"
   },
   {
    "x": 1.2,
    "views": 9540,
    "date": "2 Nov 26",
    "topic": "Getting outside diagnosis",
    "fmt": "Principle",
    "line": "Nobody tells you this about helping people get results: half the job is strategy and tactics.",
    "url": "https://www.instagram.com/reel/DfQAk2iEZve/"
   }
  ]
 },
 {
  "title": "Roles and ownership",
  "stat": "5 posts - 40% above 2 x - 1.10x median",
  "posts": [
   {
    "x": 3.2,
    "views": 19344,
    "date": "15 Sep 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "Between 100K and 300K a month, everything feels harder than it should.",
    "url": "https://www.instagram.com/reel/DdUF3YFjX0z/"
   },
   {
    "x": 2.9,
    "views": 28561,
    "date": "20 Oct 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "What got you to $100K to $300K a month usually won’t get you much further.",
    "url": "https://www.instagram.com/reel/DeupJUQCDt9/"
   },
   {
    "x": 1.1,
    "views": 9629,
    "date": "16 Nov 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "Growing doesn’t take a big team anymore.",
    "url": "https://www.instagram.com/reel/Df0Kj2MpBAk/"
   },
   {
    "x": 0.8,
    "views": 5424,
    "date": "21 Sep 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "Before adding another channel, ask yourself one question: do you and your team actually have the testing bandwidth?",
    "url": "https://www.instagram.com/reel/Ddjit1iDpJ1/"
   }
  ]
 }
];
const LESS: Row[] = [
 [
  "JeremyAi user results",
  20,
  "0.82",
  "5%",
  1
 ],
 [
  "Focus and thinking time",
  18,
  "0.71",
  "6%",
  0
 ],
 [
  "Decision making",
  16,
  "0.79",
  "0%",
  0
 ],
 [
  "Honesty with numbers",
  13,
  "0.98",
  "8%",
  0
 ],
 [
  "Identity and beliefs",
  13,
  "0.81",
  "0%",
  0
 ],
 [
  "Upsells and LTV",
  13,
  "1.01",
  "0%",
  0
 ],
 [
  "Finding the bottleneck",
  12,
  "0.90",
  "0%",
  0
 ],
 [
  "Pixel conditioning and targeting",
  11,
  "0.74",
  "0%",
  0
 ]
];
const CTA_ROWS: Row[] = [
 [
  "\"CLASS\"",
  24,
  "1.31",
  "33%",
  2
 ],
 [
  "\"CALL\"",
  13,
  "1.17",
  "8%",
  0
 ],
 [
  "\"BREAKDOWN\"",
  11,
  "1.10",
  "27%",
  1
 ],
 [
  "No keyword",
  246,
  "1.04",
  "22%",
  22
 ],
 [
  "\"SALES\"",
  10,
  "0.94",
  "0%",
  0
 ],
 [
  "\"SHOW\"",
  15,
  "0.91",
  "27%",
  2
 ],
 [
  "\"AI\"",
  75,
  "0.90",
  "12%",
  1
 ],
 [
  "\"SCALE\"",
  134,
  "0.82",
  "12%",
  8
 ],
 [
  "\"WEBINAR\"",
  16,
  "0.80",
  "12%",
  0
 ],
 [
  "\"ADS\"",
  10,
  "0.68",
  "10%",
  0
 ]
];

function StatRows({ rows, unit }: { rows: Row[]; unit: string }) {
  return (
    <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
      {rows.map(([k, n, m, h, t3]) => (
        <div key={k} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 px-5 py-4">
          <span className="font-display text-lg font-extrabold text-white w-20 flex-shrink-0">{m}x</span>
          <span className="flex-1 min-w-[10rem] text-zinc-200">{k}</span>
          <span className="text-xs text-zinc-500">{n} {unit} - {h} above 2 x - {t3} above 3 x</span>
        </div>
      ))}
    </div>
  );
}

const TABS = [
  { id: 'data', label: 'Your data' },
  { id: 'topics', label: 'By topic' },
  { id: 'themes', label: 'Outlier themes' },
  { id: 'opportunities', label: 'Opportunities' },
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

export default function JeremyData() {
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
    <PasswordGate storageKey="jeremy-unlocked">
      <div className="min-h-screen bg-base">
        <SEO title="Jeremy - Your data" description="Content data." path="/jeremyhaynes" noIndex />
        <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

        <section className="pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="accent-line mb-8" />
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">Instagram</p>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.08] mb-6">
              Your data.
            </h1>
          </div>
        </section>

        <div className="border-y border-zinc-800">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-5 pb-4 -mb-10">
            <Tabs tabs={TABS} active={tab} onChange={change} />
          </div>
        </div>

        {tab === 'data' && (
          <Wrap>
            <Kicker>Reels</Kicker>
            <H2 className="mb-10">Posts above 3 x.</H2>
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
            <H2 className="mb-10">Core topics.</H2>
            <div className="space-y-12">
              {TOPICS.map(([t, n, h]) => (
                <div key={t}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{t}</h3>
                    <span className="text-sm font-medium text-blue-400">{n} posts - {h} above 2 x - top {Math.min(n, 8)} shown</span>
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

        {tab === 'themes' && (
          <Wrap>
            <Kicker>Outlier themes</Kicker>
            <H2 className="mb-4">Themes of the 103 posts above 2 x.</H2>
            <P className="mb-10">Each post sits in one theme, read from its caption.</P>
            <div className="space-y-12">
              {THEMES.map((o) => (
                <div key={o.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{o.title}</h3>
                    <span className="text-sm font-medium text-blue-400">{o.stat}</span>
                  </div>
                  <P className="mb-4">{o.what}</P>
                  <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                    {o.posts.map((p) => (
                      <PostRow key={p.url} p={p} showTopic={false} dim={false} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Wrap>
        )}

        {tab === 'opportunities' && (
          <>
            <Wrap>
              <Kicker>Story or principle</Kicker>
              <H2 className="mb-4">Stories beat principles.</H2>
              <P className="mb-10">132 of 590 posts are stories: a specific member, founder, call or moment. The rest state a principle.</P>
              <StatRows rows={KIND_ROWS} unit="posts" />
            </Wrap>
            <div className="gradient-line" />
            <Wrap>
              <Kicker>Post more</Kicker>
              <H2 className="mb-10">Hit 2 x on 40% or more.</H2>
              <div className="space-y-12">
                {MORE.map((o) => (
                  <div key={o.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                      <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{o.title}</h3>
                      <span className="text-sm font-medium text-blue-400">{o.stat}</span>
                    </div>
                    <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                      {o.posts.map((p) => (
                        <PostRow key={p.url} p={p} showTopic={false} dim />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Wrap>
            <div className="gradient-line" />
            <Wrap>
              <Kicker>Post less</Kicker>
              <H2 className="mb-4">Posted 10 or more times, rarely above 2 x.</H2>
              <P className="mb-10">Sales team and closing as a whole: 32 posts, none above 2 x.</P>
              <StatRows rows={LESS} unit="posts" />
            </Wrap>
            <div className="gradient-line" />
            <Wrap>
              <Kicker>Openers</Kicker>
              <H2 className="mb-4">The first line of the caption.</H2>
              <P className="mb-10">One post can sit in more than one row.</P>
              <StatRows rows={OPEN_ROWS} unit="posts" />
              <div className="space-y-12 mt-12">
                {Object.entries(OPEN_EX).map(([k, ps]) => (
                  <div key={k}>
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-white mb-4">{k}</h3>
                    <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                      {ps.map((p) => (
                        <PostRow key={p.url} p={p} showTopic dim={false} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Wrap>
            <div className="gradient-line" />
            <Wrap>
              <Kicker>Calls to action</Kicker>
              <H2 className="mb-4">Comment keywords.</H2>
              <P className="mb-10">Keywords used on 10 or more posts. Views only.</P>
              <StatRows rows={CTA_ROWS} unit="posts" />
            </Wrap>
          </>
        )}

        <Footer />
      </div>
    </PasswordGate>
  );
}
