import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Tabs } from '../components/undeniable/Bits';
import PasswordGate from '../components/PasswordGate';

/* Jeremy Haynes (@jeremy). Content data page, same gate idea as /dainwalker.
   Sean, 20 Dec 2026: "produce some opportunities for @jeremy, it should have his data",
   then "get more granular with what the themes are of the outliers", then "present this better".
   Source: Sandcastles, his last 600 reels (17 Jun to 18 Dec 2026). x = views against the median
   of his previous 30 reels. Topics and themes read from the full captions. Every bar is the share
   of posts that beat 2 x. Built from ~/Desktop/Bottleneck Analysis/builder/jeremy_tsx.py. */

type Post = { x: number; views: number; date: string; topic: string; fmt: string; line: string; url: string };
/* [label, posts, share above 2 x (0 to 100), median x] */
type Bar = [string, number, number, string];
type Finding = { title: string; note: string; bars: Bar[] };
type Group = { title: string; what?: string; bar: Bar; posts: Post[] };

const BASE: number = 17;
const TOTAL: number = 590;
const SUMMARY: Finding[] = [
 {
  "title": "Stories beat principles.",
  "note": "132 of 590 posts are stories: a specific member, founder, call or moment. The rest state a principle.",
  "bars": [
   [
    "Story",
    132,
    33,
    "1.36"
   ],
   [
    "Principle",
    458,
    13,
    "0.92"
   ]
  ]
 },
 {
  "title": "A number or a person in the first line.",
  "note": "12 posts name a revenue band. 85 start with You or Your.",
  "bars": [
   [
    "Names a revenue band, like $100K to $300K a month",
    12,
    75,
    "2.85"
   ],
   [
    "Starts with a person: a founder, a member, a client",
    18,
    50,
    "2.11"
   ],
   [
    "A $ or revenue figure in the first line",
    52,
    46,
    "1.85"
   ],
   [
    "Starts with You or Your",
    85,
    9,
    "0.91"
   ]
  ]
 },
 {
  "title": "Member and founder results lead the topics.",
  "note": "Member and founder results against the three core teaching topics: funnels, paid ads and sales.",
  "bars": [
   [
    "Member and founder results",
    33,
    39,
    "1.45"
   ],
   [
    "Funnels",
    99,
    13,
    "0.91"
   ],
   [
    "Paid ads and creative",
    65,
    11,
    "0.83"
   ],
   [
    "Sales team and closing",
    32,
    0,
    "0.93"
   ]
  ]
 },
 {
  "title": "Calls to action.",
  "note": "The keyword asked for in the caption. Views only.",
  "bars": [
   [
    "\"CLASS\"",
    24,
    33,
    "1.31"
   ],
   [
    "No keyword",
    246,
    22,
    "1.04"
   ],
   [
    "\"AI\"",
    75,
    12,
    "0.90"
   ],
   [
    "\"SCALE\"",
    134,
    12,
    "0.82"
   ]
  ]
 }
];
const THEMES: Group[] = [
 {
  "title": "His own business, real numbers",
  "what": "How his own team, prices, revenue, margins and tests actually run.",
  "bar": [
   "",
   16,
   0,
   ""
  ],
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
    "x": 5.1,
    "views": 36114,
    "date": "15 Dec 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "The expenses it takes to build a big business scare most people off before they ever get there.",
    "url": "https://www.instagram.com/reel/Dg-hBpgzQyI/"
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
    "x": 2.9,
    "views": 21249,
    "date": "15 Oct 26",
    "topic": "Organic and retargeting content",
    "fmt": "Story",
    "line": "For 30 days I ignored every organic rule I was ever taught.",
    "url": "https://www.instagram.com/reel/DehVyUDjISU/"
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
    "x": 2.4,
    "views": 14315,
    "date": "13 Oct 26",
    "topic": "Organic and retargeting content",
    "fmt": "Story",
    "line": "Over the past stretch, my team pushed every platform hard.",
    "url": "https://www.instagram.com/reel/DecMIKhDUnq/"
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
    "x": 2.4,
    "views": 17589,
    "date": "30 Oct 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "In 2025, my education company hit $10 million in cash collected.",
    "url": "https://www.instagram.com/reel/DfH9oWJDzL0/"
   },
   {
    "x": 2.3,
    "views": 18175,
    "date": "11 Nov 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Story",
    "line": "How fast you fix a problem in your business comes down to one thing: your reasons.",
    "url": "https://www.instagram.com/reel/DfnLtZuCfId/"
   },
   {
    "x": 2.3,
    "views": 17419,
    "date": "7 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Story",
    "line": "Inner Circle started at $1,500 a month.",
    "url": "https://www.instagram.com/reel/DeMohXaCF5H/"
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
    "x": 2.1,
    "views": 12233,
    "date": "18 Sep 26",
    "topic": "Organic and retargeting content",
    "fmt": "Story",
    "line": "Posting more isn't a scaling strategy on its own.",
    "url": "https://www.instagram.com/reel/Ddb0PUplL0P/"
   }
  ]
 },
 {
  "title": "Personal moments and possessions",
  "what": "One line posts, cars, the office, his fitness, awards and event dates.",
  "bar": [
   "",
   16,
   0,
   ""
  ],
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
    "x": 5.4,
    "views": 53985,
    "date": "22 Oct 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "Opening my $25M award!",
    "url": "https://www.instagram.com/reel/Dex-TVvxKpM/"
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
    "x": 2.9,
    "views": 25544,
    "date": "8 Nov 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Get Richer",
    "url": "https://www.instagram.com/reel/DffRNfWxDEo/"
   },
   {
    "x": 2.8,
    "views": 17942,
    "date": "1 Oct 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Must get richer follow for more @jeremy",
    "url": "https://www.instagram.com/reel/Dd90301ivsM/"
   },
   {
    "x": 2.8,
    "views": 23648,
    "date": "13 Nov 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Make it happen",
    "url": "https://www.instagram.com/reel/Dfqq-2DRCqH/"
   },
   {
    "x": 2.6,
    "views": 23001,
    "date": "8 Nov 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Q1 Jeremy’s Inner Circle Mastermind Jan 16th and 17th 2027 ⭕",
    "url": "https://www.instagram.com/reel/Dfdk7tIRW1k/"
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
   },
   {
    "x": 2.2,
    "views": 12408,
    "date": "9 Oct 26",
    "topic": "Inner Circle and programs",
    "fmt": "Story",
    "line": "Q4 Jeremy’s Inner Circle Mastermind ⭕",
    "url": "https://www.instagram.com/reel/DeSoFwgx3fM/"
   },
   {
    "x": 2.1,
    "views": 13206,
    "date": "8 Oct 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "Why pinball?",
    "url": "https://www.instagram.com/reel/DePbQPMx471/"
   }
  ]
 },
 {
  "title": "A real founder or member, with the number",
  "what": "A specific person, their revenue or result, and what changed.",
  "bar": [
   "",
   15,
   0,
   ""
  ],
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
    "x": 3.9,
    "views": 17153,
    "date": "2 Dec 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A member thought he had lost a $100K deal.",
    "url": "https://www.instagram.com/reel/Dgc76-yNIpv/"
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
   },
   {
    "x": 2.5,
    "views": 13986,
    "date": "7 Dec 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "Two members of my Inner Circle just made the top 10 of Australia’s fastest growing companies, at number 7 and number 8.",
    "url": "https://www.instagram.com/reel/Dgpz5SGSGWC/"
   },
   {
    "x": 2.4,
    "views": 20729,
    "date": "6 Nov 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder I spoke with went from $80K to $100K to $240K in 90 days, and then asked me whether he should move into a new ...",
    "url": "https://www.instagram.com/reel/DfaapEFgsgO/"
   },
   {
    "x": 2.2,
    "views": 12853,
    "date": "23 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Story",
    "line": "One of our clients runs a cold paid ads call funnel on a 22,000 dollar offer and holds a show rate above 75% with a clos...",
    "url": "https://www.instagram.com/reel/DdolfaqjGHk/"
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
    "x": 2.0,
    "views": 17211,
    "date": "3 Sep 26",
    "topic": "Honesty with numbers",
    "fmt": "Story",
    "line": "Ask yourself how often you say you want to get richer.",
    "url": "https://www.instagram.com/reel/Dc1TNLZCSL3/"
   }
  ]
 },
 {
  "title": "One fix for one funnel step",
  "what": "A single page, video, message or rule for one step: show rate, sales page, proof, opt in, webinar.",
  "bar": [
   "",
   12,
   0,
   ""
  ],
  "posts": [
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
    "x": 2.5,
    "views": 14321,
    "date": "9 Dec 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "I’m strongly in favor of showing your price upfront, especially when you sell to wealthy buyers.",
    "url": "https://www.instagram.com/reel/DgvY2h5htsM/"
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
   },
   {
    "x": 2.4,
    "views": 12320,
    "date": "19 Aug 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Five things every high performing webinar does that most people skip.",
    "url": "https://www.instagram.com/reel/DcOdi-Un5F8/"
   },
   {
    "x": 2.4,
    "views": 21255,
    "date": "19 Nov 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "If prospects are finding negative reviews about you before a sales call, don’t hope they skip them.",
    "url": "https://www.instagram.com/reel/Df7rRuDi8JO/"
   },
   {
    "x": 2.3,
    "views": 19775,
    "date": "16 Nov 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "Making people opt in before they can see your offer could be pushing your best buyers away.",
    "url": "https://www.instagram.com/reel/Df0DtHCgXZ5/"
   },
   {
    "x": 2.2,
    "views": 12128,
    "date": "24 Sep 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "Nobody is watching your VSL start to finish.",
    "url": "https://www.instagram.com/reel/DdrJxWqDhsO/"
   }
  ]
 },
 {
  "title": "The $100K to $300K a month founder",
  "what": "Calls out one revenue band by name: what wealth, workload and the next level look like there.",
  "bar": [
   "",
   11,
   0,
   ""
  ],
  "posts": [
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
    "x": 4.0,
    "views": 23119,
    "date": "14 Oct 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Businesses doing $100K to $300K a month tend to overcomplicate everything about getting to the next level.",
    "url": "https://www.instagram.com/reel/Deew2mPFlRH/"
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
    "x": 3.2,
    "views": 19344,
    "date": "15 Sep 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "Between 100K and 300K a month, everything feels harder than it should.",
    "url": "https://www.instagram.com/reel/DdUF3YFjX0z/"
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
    "x": 2.9,
    "views": 28561,
    "date": "20 Oct 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "What got you to $100K to $300K a month usually won’t get you much further.",
    "url": "https://www.instagram.com/reel/DeupJUQCDt9/"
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
    "x": 2.6,
    "views": 13834,
    "date": "25 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "The pattern I see most often in the 100 to 300K a month range is people who genuinely feel busy, engaged, and overwhelme...",
    "url": "https://www.instagram.com/reel/Ddt129ODKq0/"
   },
   {
    "x": 2.5,
    "views": 14411,
    "date": "29 Sep 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "There’s a point where making more money stops being about buying more stuff.",
    "url": "https://www.instagram.com/reel/Dd4PzWBjmT1/"
   },
   {
    "x": 2.2,
    "views": 11713,
    "date": "4 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "Some of my staff are wealthier than founders I coach who make $100K to $300K a month.",
    "url": "https://www.instagram.com/reel/DgiMQAdta5k/"
   }
  ]
 },
 {
  "title": "Rules for scaling",
  "what": "Why returns dip before they grow, trusting a mentor, filming everywhere, fixing the bottleneck you cannot see.",
  "bar": [
   "",
   10,
   0,
   ""
  ],
  "posts": [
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
    "x": 3.4,
    "views": 26375,
    "date": "30 Oct 26",
    "topic": "Getting outside diagnosis",
    "fmt": "Principle",
    "line": "The fastest way to get results from a mentor is to stop fighting the process.",
    "url": "https://www.instagram.com/reel/DfILRUPDNuF/"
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
    "x": 2.7,
    "views": 12555,
    "date": "18 Aug 26",
    "topic": "Ad fatigue and hooks",
    "fmt": "Principle",
    "line": "Ad fatigue will take you apart if you can't read it.",
    "url": "https://www.instagram.com/reel/DcMGmJijhds/"
   },
   {
    "x": 2.5,
    "views": 16327,
    "date": "10 Dec 26",
    "topic": "Authentic personal brand",
    "fmt": "Principle",
    "line": "If you run a personal brand and want to take your face out of the business, think hard before you do it.",
    "url": "https://www.instagram.com/reel/Dgx9nm_hNiz/"
   },
   {
    "x": 2.2,
    "views": 23329,
    "date": "27 Aug 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "Ask yourself what the real block is.",
    "url": "https://www.instagram.com/reel/DcjYdBljbHw/"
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
    "x": 2.2,
    "views": 8985,
    "date": "14 Aug 26",
    "topic": "Getting outside diagnosis",
    "fmt": "Principle",
    "line": "You can be completely convinced you need one thing and be looking at the exact wrong part of the business.",
    "url": "https://www.instagram.com/reel/DcBli7fna4d/"
   },
   {
    "x": 2.1,
    "views": 12775,
    "date": "10 Dec 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "Your audience notices sameness before they notice your message.",
    "url": "https://www.instagram.com/reel/Dgx2zRrhQTj/"
   }
  ]
 },
 {
  "title": "Inside knowledge of Meta and AI",
  "what": "What Meta tracks, how AI should run ads and sales calls, and what gets an account banned.",
  "bar": [
   "",
   8,
   0,
   ""
  ],
  "posts": [
   {
    "x": 2.7,
    "views": 12400,
    "date": "3 Dec 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "Connecting AI to your ad account the wrong way can get that account flagged or even banned.",
    "url": "https://www.instagram.com/reel/DgfnhcuKMua/"
   },
   {
    "x": 2.5,
    "views": 9237,
    "date": "7 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Fast answers are cheap.",
    "url": "https://www.instagram.com/reel/Dbv5LeulkmF/"
   },
   {
    "x": 2.3,
    "views": 10388,
    "date": "17 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Generic AI gives you generic answers because it doesn't know your business.",
    "url": "https://www.instagram.com/reel/DcJho7NDaGT/"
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
    "x": 2.2,
    "views": 7903,
    "date": "4 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "If you're still doing your marketing the old way, you're leaving an enormous amount on the table.",
    "url": "https://www.instagram.com/reel/Dbn8fZlknmm/"
   },
   {
    "x": 2.2,
    "views": 8271,
    "date": "10 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "If you are still listening to sales calls yourself, you are burning a couple hundred hours a year on work an agent can d...",
    "url": "https://www.instagram.com/reel/Db3ZBe-jaUe/"
   },
   {
    "x": 2.1,
    "views": 9203,
    "date": "1 Dec 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "Should AI be running your Meta ads?",
    "url": "https://www.instagram.com/reel/Dgad6VShroe/"
   }
  ]
 },
 {
  "title": "Who to sell to and what to sell",
  "what": "Wealthy buyers vs the mass market, buyer types, offer stacks and messaging at the buyer's level.",
  "bar": [
   "",
   8,
   0,
   ""
  ],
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
    "views": 16238,
    "date": "17 Sep 26",
    "topic": "Creative testing and formats",
    "fmt": "Principle",
    "line": "If the wrong people keep coming through your funnel, your offer probably isn't the issue.",
    "url": "https://www.instagram.com/reel/DdZPiLhjIfY/"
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
   },
   {
    "x": 2.2,
    "views": 18619,
    "date": "2 Sep 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "Weak offers usually solve one problem and stop there.",
    "url": "https://www.instagram.com/reel/DcyoRasCW9h/"
   }
  ]
 },
 {
  "title": "An everyday object with a price on it",
  "what": "A tree, a dog's surgery, energy drink cans, a fixer upper, groceries, a road rebuilt in days.",
  "bar": [
   "",
   7,
   0,
   ""
  ],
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
    "views": 15451,
    "date": "12 Oct 26",
    "topic": "Speed and execution",
    "fmt": "Story",
    "line": "Japan has rebuilt a collapsed road in a matter of days.",
    "url": "https://www.instagram.com/reel/DeZ098ejbmj/"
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
    "views": 19886,
    "date": "13 Nov 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "If your price is too low, people won’t take you seriously.",
    "url": "https://www.instagram.com/reel/DfsOcSiGYPN/"
   },
   {
    "x": 2.1,
    "views": 23191,
    "date": "19 Oct 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "When something sounds overpriced, it’s usually because you can’t see everything that goes into it.",
    "url": "https://www.instagram.com/reel/Derh_GjGDCM/"
   }
  ]
 }
];
const TOPICS: Group[] = [
 {
  "title": "Lifestyle and personal",
  "bar": [
   "Lifestyle and personal",
   18,
   50,
   "1.97"
  ],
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
   },
   {
    "x": 2.1,
    "views": 13206,
    "date": "8 Oct 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "Why pinball?",
    "url": "https://www.instagram.com/reel/DePbQPMx471/"
   },
   {
    "x": 1.8,
    "views": 13874,
    "date": "7 Oct 26",
    "topic": "Office",
    "fmt": "Story",
    "line": "You guys like new backdrop or no lol",
    "url": "https://www.instagram.com/reel/DeMuPLHxG5m/"
   },
   {
    "x": 1.7,
    "views": 9087,
    "date": "26 Sep 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "What’s your favorite thing to collect?",
    "url": "https://www.instagram.com/reel/DdwSyu8xAGb/"
   },
   {
    "x": 1.6,
    "views": 9707,
    "date": "3 Oct 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "Everybody needs a phantom",
    "url": "https://www.instagram.com/reel/DeDJq6ARif6/"
   },
   {
    "x": 1.5,
    "views": 12961,
    "date": "9 Nov 26",
    "topic": "Personal life",
    "fmt": "Story",
    "line": "Most people never decide how they’ll measure whether their life is actually good.",
    "url": "https://www.instagram.com/reel/Dfh0Y0JjoTD/"
   },
   {
    "x": 1.5,
    "views": 11642,
    "date": "5 Jul 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "Quick stop at the mansory dealership - ty for after hours entry @limitedspec",
    "url": "https://www.instagram.com/reel/DabegHWxltV/"
   },
   {
    "x": 1.2,
    "views": 7276,
    "date": "14 Sep 26",
    "topic": "Personal life",
    "fmt": "Story",
    "line": "I stopped treating books like something to complete and started treating them like something to take from.",
    "url": "https://www.instagram.com/reel/DdR8gLVCnnu/"
   },
   {
    "x": 0.9,
    "views": 10374,
    "date": "20 Oct 26",
    "topic": "Personal life",
    "fmt": "Story",
    "line": "How many trees can you buy",
    "url": "https://www.instagram.com/reel/Des2LA9RILe/"
   },
   {
    "x": 0.6,
    "views": 5664,
    "date": "9 Nov 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "The pinball wall at the office is one machine away from done.",
    "url": "https://www.instagram.com/reel/DfiCGKyEt47/"
   },
   {
    "x": 0.6,
    "views": 5666,
    "date": "26 Oct 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "Quick office update: we’re finishing the last wall of the pinball room.",
    "url": "https://www.instagram.com/reel/De9_BXXDNoe/"
   }
  ]
 },
 {
  "title": "Member and founder results",
  "bar": [
   "Member and founder results",
   33,
   39,
   "1.45"
  ],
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
   },
   {
    "x": 2.6,
    "views": 23001,
    "date": "8 Nov 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Q1 Jeremy’s Inner Circle Mastermind Jan 16th and 17th 2027 ⭕",
    "url": "https://www.instagram.com/reel/Dfdk7tIRW1k/"
   },
   {
    "x": 2.5,
    "views": 13986,
    "date": "7 Dec 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "Two members of my Inner Circle just made the top 10 of Australia’s fastest growing companies, at number 7 and number 8.",
    "url": "https://www.instagram.com/reel/Dgpz5SGSGWC/"
   },
   {
    "x": 2.4,
    "views": 20729,
    "date": "6 Nov 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder I spoke with went from $80K to $100K to $240K in 90 days, and then asked me whether he should move into a new ...",
    "url": "https://www.instagram.com/reel/DfaapEFgsgO/"
   },
   {
    "x": 2.4,
    "views": 17589,
    "date": "30 Oct 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "In 2025, my education company hit $10 million in cash collected.",
    "url": "https://www.instagram.com/reel/DfH9oWJDzL0/"
   },
   {
    "x": 2.2,
    "views": 12408,
    "date": "9 Oct 26",
    "topic": "Inner Circle and programs",
    "fmt": "Story",
    "line": "Q4 Jeremy’s Inner Circle Mastermind ⭕",
    "url": "https://www.instagram.com/reel/DeSoFwgx3fM/"
   },
   {
    "x": 1.9,
    "views": 17857,
    "date": "4 Sep 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Inner Circle is closing at 250 members and I am not moving that number.",
    "url": "https://www.instagram.com/reel/Dc3399FgOu4/"
   },
   {
    "x": 1.8,
    "views": 18096,
    "date": "21 Oct 26",
    "topic": "Member trophies",
    "fmt": "Story",
    "line": "When this Inner Circle member joined, he was just over our income threshold, doing a couple hundred thousand a month.",
    "url": "https://www.instagram.com/reel/Dewyc5MjcJl/"
   },
   {
    "x": 1.8,
    "views": 16473,
    "date": "27 Oct 26",
    "topic": "Member trophies",
    "fmt": "Story",
    "line": "One Inner Circle member joined already doing $600K a month.",
    "url": "https://www.instagram.com/reel/DfAPM8cAQgs/"
   },
   {
    "x": 1.4,
    "views": 11488,
    "date": "2 Nov 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder I worked with went from $1.4 million a month down to $700K a month.",
    "url": "https://www.instagram.com/reel/DfPy3bRj4vj/"
   },
   {
    "x": 1.4,
    "views": 13639,
    "date": "4 Sep 26",
    "topic": "Inner Circle and programs",
    "fmt": "Story",
    "line": "One of our members hit 400K in a month and told me it was printing.",
    "url": "https://www.instagram.com/reel/Dc3_MWFDXrp/"
   },
   {
    "x": 1.4,
    "views": 11277,
    "date": "5 Nov 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "One Inner Circle member is the most all-in person I’ve ever met.",
    "url": "https://www.instagram.com/reel/DfXu9B-mcf0/"
   },
   {
    "x": 1.3,
    "views": 10311,
    "date": "2 Nov 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "An Inner Circle member ran a VA placement service at about $1,000 a month, and his paid ads kept losing money, sitting a...",
    "url": "https://www.instagram.com/reel/DfPrwx1CuaR/"
   },
   {
    "x": 1.2,
    "views": 6491,
    "date": "25 Sep 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Anything you're around consistently becomes normal to you.",
    "url": "https://www.instagram.com/reel/DduRN_6gKfI/"
   },
   {
    "x": 1.2,
    "views": 10506,
    "date": "18 Nov 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "Nobody gets to $10M a month on one strategy.",
    "url": "https://www.instagram.com/reel/Df5GdzFoc9Z/"
   },
   {
    "x": 1.2,
    "views": 8244,
    "date": "15 Dec 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "A member of one of my programs joined at $30K a month.",
    "url": "https://www.instagram.com/reel/Dg-uzptoD_I/"
   },
   {
    "x": 1.1,
    "views": 8681,
    "date": "12 Nov 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "Sometimes a business stops growing because the owner stopped doing things for himself.",
    "url": "https://www.instagram.com/reel/DfpptndiYPR/"
   },
   {
    "x": 0.9,
    "views": 7463,
    "date": "11 Nov 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Most of what I hear after our masterminds is some version of \"this is exactly what I've been looking for.\" Ambitious ope...",
    "url": "https://www.instagram.com/reel/DfnSkNtEZyp/"
   },
   {
    "x": 0.9,
    "views": 8267,
    "date": "27 Jun 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Comment “mastermind” for the application link to join DISCLAIMER: your odds of ever hitting $1M/mo are near impossible a...",
    "url": "https://www.instagram.com/reel/DaGhtuExC1a/"
   },
   {
    "x": 0.8,
    "views": 3019,
    "date": "5 Aug 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Once a year I take everything I know about digital marketing and hand it over in full.",
    "url": "https://www.instagram.com/reel/Dbqax2pE-Xs/"
   },
   {
    "x": 0.8,
    "views": 8656,
    "date": "20 Oct 26",
    "topic": "Member trophies",
    "fmt": "Story",
    "line": "At our latest Inner Circle mastermind, four members received their first $1M a month trophies, and one member received o...",
    "url": "https://www.instagram.com/reel/DeuN1_bCFHw/"
   },
   {
    "x": 0.7,
    "views": 6386,
    "date": "13 Nov 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "If your business isn’t improving no matter how hard you push, you might be making decisions on numbers that aren’t real.",
    "url": "https://www.instagram.com/reel/DfsVWRjERHq/"
   },
   {
    "x": 0.7,
    "views": 7009,
    "date": "23 Oct 26",
    "topic": "Member trophies",
    "fmt": "Story",
    "line": "Four Inner Circle members got their first $1M a month trophy, all within a 30-day stretch.",
    "url": "https://www.instagram.com/reel/De11PrfCIr7/"
   },
   {
    "x": 0.6,
    "views": 7967,
    "date": "16 Oct 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Hitting a goal can quietly kill your momentum if nothing comes after it.",
    "url": "https://www.instagram.com/reel/DekV_DHkyXz/"
   },
   {
    "x": 0.2,
    "views": 1710,
    "date": "23 Nov 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "If paid ads keep failing for you, you might be quitting before you’ve beaten the real problem.",
    "url": "https://www.instagram.com/reel/DgF3goMhrio/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "26 Nov 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Being around people who’ve already done it changes what you believe is possible.",
    "url": "https://www.instagram.com/reel/DgNzqDpxihQ/"
   }
  ]
 },
 {
  "title": "Organic content",
  "bar": [
   "Organic content",
   20,
   35,
   "1.02"
  ],
  "posts": [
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
   },
   {
    "x": 1.2,
    "views": 6484,
    "date": "28 Sep 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "The Hammer Them campaign exists to make your salespeople's jobs easier.",
    "url": "https://www.instagram.com/reel/Dd1dQ7wjQ22/"
   },
   {
    "x": 1.1,
    "views": 7895,
    "date": "15 Oct 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "YouTube is a moat.",
    "url": "https://www.instagram.com/reel/DehqOpfI-0u/"
   },
   {
    "x": 1.0,
    "views": 5997,
    "date": "2 Oct 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "There's only one kind of high ticket business that can skip content ads: one with a truly exceptional sales team.",
    "url": "https://www.instagram.com/reel/DeAL89lDmCm/"
   },
   {
    "x": 0.9,
    "views": 5784,
    "date": "16 Sep 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "The best content ideas I've ever had didn't come from a brainstorm.",
    "url": "https://www.instagram.com/reel/DdWxeGXFF2-/"
   },
   {
    "x": 0.8,
    "views": 6010,
    "date": "17 Dec 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "Chasing views is one of the fastest ways to make your content stop making money.",
    "url": "https://www.instagram.com/reel/DhDjvrdRlWb/"
   },
   {
    "x": 0.8,
    "views": 4754,
    "date": "23 Sep 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "Everyone you sell to has their own preferred place to consume content.",
    "url": "https://www.instagram.com/reel/DdpAzSfEYmB/"
   },
   {
    "x": 0.8,
    "views": 6985,
    "date": "17 Nov 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "If you only run paid ads and skip organic content, you’re missing what your best leads do before they buy.",
    "url": "https://www.instagram.com/reel/Df2vU65NWJN/"
   },
   {
    "x": 0.8,
    "views": 5311,
    "date": "7 Oct 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "Most people think of content as a way to get discovered.",
    "url": "https://www.instagram.com/reel/DeND6kFgfjr/"
   },
   {
    "x": 0.6,
    "views": 5201,
    "date": "5 Nov 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "When everyone in your market looks and sounds the same, the best way to hold attention is to lead instead of follow.",
    "url": "https://www.instagram.com/reel/DfXoDUCDTBF/"
   },
   {
    "x": 0.6,
    "views": 7773,
    "date": "16 Oct 26",
    "topic": "Organic and retargeting content",
    "fmt": "Story",
    "line": "I treat my YouTube channel like a TV network.",
    "url": "https://www.instagram.com/reel/DekPCBEgOnZ/"
   },
   {
    "x": 0.6,
    "views": 4816,
    "date": "14 Dec 26",
    "topic": "Organic and retargeting content",
    "fmt": "Story",
    "line": "It has never been more competitive to scale a coaching business.",
    "url": "https://www.instagram.com/reel/Dg71VwdS2AR/"
   },
   {
    "x": 0.6,
    "views": 5030,
    "date": "6 Nov 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "In a crowded market, information builds trust.",
    "url": "https://www.instagram.com/reel/DfaM5HfCnZx/"
   }
  ]
 },
 {
  "title": "Team and operations",
  "bar": [
   "Team and operations",
   22,
   23,
   "0.98"
  ],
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
   },
   {
    "x": 1.1,
    "views": 6396,
    "date": "4 Dec 26",
    "topic": "Leading the team",
    "fmt": "Principle",
    "line": "Your team is constantly taking in information that shapes what they believe is possible.",
    "url": "https://www.instagram.com/reel/DgiaCOUtlnK/"
   },
   {
    "x": 1.1,
    "views": 8325,
    "date": "11 Dec 26",
    "topic": "Hiring and team",
    "fmt": "Principle",
    "line": "Million dollar months can make your life miserable if you scale the wrong way.",
    "url": "https://www.instagram.com/reel/Dg0N3X_F5yk/"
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
    "x": 0.9,
    "views": 5246,
    "date": "16 Sep 26",
    "topic": "Inside the business",
    "fmt": "Story",
    "line": "Simplifying doesn't mean shrinking your ambition.",
    "url": "https://www.instagram.com/reel/DdW4U4CAr3F/"
   },
   {
    "x": 0.8,
    "views": 4812,
    "date": "7 Dec 26",
    "topic": "Leading the team",
    "fmt": "Story",
    "line": "As a founder, you have to be the propaganda machine for your own company.",
    "url": "https://www.instagram.com/reel/DgqPSPXBo8c/"
   },
   {
    "x": 0.8,
    "views": 7268,
    "date": "9 Nov 26",
    "topic": "Leading the team",
    "fmt": "Principle",
    "line": "Mutual respect works like a power law in business.",
    "url": "https://www.instagram.com/reel/DfiI_0smfLE/"
   },
   {
    "x": 0.8,
    "views": 4850,
    "date": "14 Sep 26",
    "topic": "Hiring and team",
    "fmt": "Principle",
    "line": "Hiring cuts into profit on paper.",
    "url": "https://www.instagram.com/reel/DdRoGGglMlr/"
   },
   {
    "x": 0.8,
    "views": 5424,
    "date": "21 Sep 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "Before adding another channel, ask yourself one question: do you and your team actually have the testing bandwidth?",
    "url": "https://www.instagram.com/reel/Ddjit1iDpJ1/"
   },
   {
    "x": 0.8,
    "views": 4460,
    "date": "7 Dec 26",
    "topic": "Agencies",
    "fmt": "Story",
    "line": "We once took on a client who had gone through six to eight agencies, switching about every 60 days.",
    "url": "https://www.instagram.com/reel/DgqBgujtWuR/"
   },
   {
    "x": 0.7,
    "views": 4709,
    "date": "14 Dec 26",
    "topic": "Hiring and team",
    "fmt": "Principle",
    "line": "The best hires need little to no management.",
    "url": "https://www.instagram.com/reel/Dg8J7uTQw3x/"
   },
   {
    "x": 0.7,
    "views": 5626,
    "date": "10 Nov 26",
    "topic": "Hiring and team",
    "fmt": "Principle",
    "line": "If you feel like you have no good candidates, you'll end up hiring whoever is available and calling that your best optio...",
    "url": "https://www.instagram.com/reel/DfkgB4KgRCy/"
   },
   {
    "x": 0.6,
    "views": 4126,
    "date": "5 Oct 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "Whatever drives the most revenue in your business deserves someone whose entire job is that one thing.",
    "url": "https://www.instagram.com/reel/DeHsjuugVVX/"
   },
   {
    "x": 0.5,
    "views": 5622,
    "date": "26 Aug 26",
    "topic": "Inside the business",
    "fmt": "Story",
    "line": "These are the exact systems that took my business to a million a month in recurring revenue.",
    "url": "https://www.instagram.com/reel/DcgfKRgDDCR/"
   },
   {
    "x": 0.4,
    "views": 4030,
    "date": "8 Sep 26",
    "topic": "Hiring and team",
    "fmt": "Principle",
    "line": "If you're paying for time, you'll get time.",
    "url": "https://www.instagram.com/reel/DdCmiGtgbRz/"
   }
  ]
 },
 {
  "title": "JeremyAi",
  "bar": [
   "JeremyAi",
   75,
   20,
   "1.03"
  ],
  "posts": [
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
   },
   {
    "x": 2.5,
    "views": 9237,
    "date": "7 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Fast answers are cheap.",
    "url": "https://www.instagram.com/reel/Dbv5LeulkmF/"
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
    "views": 10388,
    "date": "17 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Generic AI gives you generic answers because it doesn't know your business.",
    "url": "https://www.instagram.com/reel/DcJho7NDaGT/"
   },
   {
    "x": 2.3,
    "views": 18175,
    "date": "11 Nov 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Story",
    "line": "How fast you fix a problem in your business comes down to one thing: your reasons.",
    "url": "https://www.instagram.com/reel/DfnLtZuCfId/"
   },
   {
    "x": 2.2,
    "views": 7903,
    "date": "4 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "If you're still doing your marketing the old way, you're leaving an enormous amount on the table.",
    "url": "https://www.instagram.com/reel/Dbn8fZlknmm/"
   },
   {
    "x": 2.2,
    "views": 8271,
    "date": "10 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "If you are still listening to sales calls yourself, you are burning a couple hundred hours a year on work an agent can d...",
    "url": "https://www.instagram.com/reel/Db3ZBe-jaUe/"
   },
   {
    "x": 2.1,
    "views": 9203,
    "date": "1 Dec 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "Should AI be running your Meta ads?",
    "url": "https://www.instagram.com/reel/Dgad6VShroe/"
   },
   {
    "x": 1.8,
    "views": 17622,
    "date": "23 Oct 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A member came into JeremyAi expecting a modest improvement on his webinar.",
    "url": "https://www.instagram.com/reel/De18E1IDf12/"
   },
   {
    "x": 1.8,
    "views": 15610,
    "date": "6 Nov 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "JeremyAi users keep finding uses we never thought of.",
    "url": "https://www.instagram.com/reel/DfaTuLnicsB/"
   },
   {
    "x": 1.7,
    "views": 7483,
    "date": "14 Aug 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "If you're stacking every creative into one ad set, most of them will never see real spend.",
    "url": "https://www.instagram.com/reel/DcBzSRaGoKB/"
   },
   {
    "x": 1.7,
    "views": 8765,
    "date": "4 Dec 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Story",
    "line": "Two clients who were paying me $10,000 a month decided to switch to JeremyAi for $1,000 a month instead.",
    "url": "https://www.instagram.com/reel/DgiFuoZqeQx/"
   },
   {
    "x": 1.7,
    "views": 8424,
    "date": "2 Dec 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A member ran his sales call analysis through JeremyAi, and it flagged something he’d missed: he didn’t have a sales prob...",
    "url": "https://www.instagram.com/reel/DgdXS2EhqrD/"
   },
   {
    "x": 1.7,
    "views": 13767,
    "date": "1 Sep 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "People paying me 10,000 a month don't get an instant reply.",
    "url": "https://www.instagram.com/reel/DcwJgnJmGqn/"
   },
   {
    "x": 1.6,
    "views": 13555,
    "date": "24 Aug 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "You don't need another course telling you what scaling looks like in theory.",
    "url": "https://www.instagram.com/reel/DcbV8VGk59f/"
   },
   {
    "x": 1.6,
    "views": 12919,
    "date": "3 Nov 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Story",
    "line": "“The product is too good for my company.” That’s an actual reason someone gave for wanting to cancel.",
    "url": "https://www.instagram.com/reel/DfSXdYwihwa/"
   },
   {
    "x": 1.5,
    "views": 7268,
    "date": "18 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "The reason your AI gives you shallow answers is that you're giving it shallow prompts.",
    "url": "https://www.instagram.com/reel/DcMRVzRjNd4/"
   },
   {
    "x": 1.5,
    "views": 5449,
    "date": "31 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "JeremyAI just got a Claude Code MCP integration, and it's one of the most useful things I've seen in a long time.",
    "url": "https://www.instagram.com/reel/DbdwH-bAbEd/"
   },
   {
    "x": 1.5,
    "views": 11553,
    "date": "3 Nov 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "Should you sell to buyers who are less financially qualified than your core customer?",
    "url": "https://www.instagram.com/reel/DfSQxXICGN_/"
   },
   {
    "x": 1.4,
    "views": 14015,
    "date": "25 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Every major AI model has the same flaw.",
    "url": "https://www.instagram.com/reel/DceBG-kDFqt/"
   },
   {
    "x": 1.4,
    "views": 8579,
    "date": "1 Oct 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Every education company is going to have an AI clone of its founder, and the ones that wait will fall behind.",
    "url": "https://www.instagram.com/reel/Dd9LjsilR79/"
   },
   {
    "x": 1.4,
    "views": 9388,
    "date": "13 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "You're making beautiful ads that don't convert because no one told you what actually works.",
    "url": "https://www.instagram.com/reel/DavgrUxiSgV/"
   },
   {
    "x": 1.3,
    "views": 4749,
    "date": "11 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "Seven figure a month operators are abusing this AI for strategy, tactics and insights on their own data.",
    "url": "https://www.instagram.com/reel/Db6FjHzgehm/"
   },
   {
    "x": 1.2,
    "views": 8982,
    "date": "12 Nov 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "The quality of what you get out of AI comes down to how well you prompt it, and most people never learn how.",
    "url": "https://www.instagram.com/reel/DfpixrilBng/"
   },
   {
    "x": 1.1,
    "views": 4150,
    "date": "12 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "There is one thing AI does in marketing that a person never realistically will.",
    "url": "https://www.instagram.com/reel/Db8pn3EkRRz/"
   },
   {
    "x": 1.1,
    "views": 4645,
    "date": "13 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Ask a general AI tool a real business question and it usually hands your own idea back to you in nicer words.",
    "url": "https://www.instagram.com/reel/Db_OgbmmmPX/"
   },
   {
    "x": 1.1,
    "views": 5118,
    "date": "26 Nov 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "The businesses getting the most out of AI setters are building their own.",
    "url": "https://www.instagram.com/reel/DgNl6BYh8Nf/"
   },
   {
    "x": 1.0,
    "views": 6085,
    "date": "25 Nov 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "JeremyAi started as a support tool, a quick way to get answers from my perspective.",
    "url": "https://www.instagram.com/reel/DgK6BSvyUer/"
   },
   {
    "x": 1.0,
    "views": 7347,
    "date": "15 Dec 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "Most business owners give AI one-off tasks and then wonder why nothing really changes.",
    "url": "https://www.instagram.com/reel/Dg-aN7MJk9D/"
   },
   {
    "x": 1.0,
    "views": 8975,
    "date": "6 Nov 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Principle",
    "line": "People turn down JeremyAi for three main reasons.",
    "url": "https://www.instagram.com/reel/DfaGAIKEVBg/"
   },
   {
    "x": 1.0,
    "views": 3665,
    "date": "29 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "Most people use AI like a search bar.",
    "url": "https://www.instagram.com/reel/DbYmijBjyL0/"
   },
   {
    "x": 1.0,
    "views": 3825,
    "date": "27 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "He's written more ads than he can count and still found room to improve in a single bottleneck analysis.",
    "url": "https://www.instagram.com/reel/DbTc9NdEfHM/"
   },
   {
    "x": 1.0,
    "views": 3507,
    "date": "4 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "You're sitting on a goldmine and don't even know it.",
    "url": "https://www.instagram.com/reel/Dbn1mJ_DGzy/"
   },
   {
    "x": 1.0,
    "views": 9748,
    "date": "21 Oct 26",
    "topic": "AI agents and workflows",
    "fmt": "Story",
    "line": "If you’re only running one AI task at a time, you’re leaving a lot of productivity on the table.",
    "url": "https://www.instagram.com/reel/Dew5RBmDAkO/"
   },
   {
    "x": 0.9,
    "views": 3456,
    "date": "11 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "You should never manually sift through your marketing data again.",
    "url": "https://www.instagram.com/reel/Db5-nYBDVkj/"
   },
   {
    "x": 0.9,
    "views": 4686,
    "date": "16 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "Trained on tens of thousands of hours of real marketing strategy.",
    "url": "https://www.instagram.com/reel/Da3PFRDDz74/"
   },
   {
    "x": 0.9,
    "views": 7296,
    "date": "21 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "The problem with generic AI is that it has no idea what you're building.",
    "url": "https://www.instagram.com/reel/DcTt8wbAYSt/"
   },
   {
    "x": 0.9,
    "views": 3233,
    "date": "10 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Nine out of ten AI products are a login screen sitting on top of a model you could already use for free.",
    "url": "https://www.instagram.com/reel/Db3nK8rk_8G/"
   },
   {
    "x": 0.8,
    "views": 3453,
    "date": "24 Jul 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Everything I post publicly is a fraction of what I actually know.",
    "url": "https://www.instagram.com/reel/DbL1c2_D6Sx/"
   },
   {
    "x": 0.8,
    "views": 3723,
    "date": "21 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "His cost per qualified call was stuck above $400.",
    "url": "https://www.instagram.com/reel/DbEHB_1FHbt/"
   },
   {
    "x": 0.8,
    "views": 2996,
    "date": "30 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "Imagine an AI that writes to your clients so well they think it's you, explains exactly what's happening in plain langua...",
    "url": "https://www.instagram.com/reel/DbbLV6YDV41/"
   },
   {
    "x": 0.8,
    "views": 3526,
    "date": "22 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "An AI that answers your questions is fine.",
    "url": "https://www.instagram.com/reel/DbGr2XIgBNg/"
   },
   {
    "x": 0.8,
    "views": 3469,
    "date": "23 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "One user plugged this into his own setup and now his ad performance gets audited every single day without him lifting a ...",
    "url": "https://www.instagram.com/reel/DbJQrUQCVuV/"
   },
   {
    "x": 0.8,
    "views": 6536,
    "date": "11 Nov 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "Sending the same email to your whole list means leaving one of the biggest advantages of AI agents unused.",
    "url": "https://www.instagram.com/reel/Dfm-AqSDkzJ/"
   },
   {
    "x": 0.8,
    "views": 4532,
    "date": "14 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "You don't have to switch tools anymore.",
    "url": "https://www.instagram.com/reel/DayFhAWgt0f/"
   },
   {
    "x": 0.8,
    "views": 5291,
    "date": "11 Sep 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "If I don't know what to ask, I get very little out of these tools.",
    "url": "https://www.instagram.com/reel/DdJysIcgVKI/"
   },
   {
    "x": 0.8,
    "views": 5597,
    "date": "10 Dec 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "Ever built an AI workflow and realized it's not doing what you wanted?",
    "url": "https://www.instagram.com/reel/DgyEjz8iZfU/"
   },
   {
    "x": 0.8,
    "views": 8087,
    "date": "25 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Story",
    "line": "Here's the AI stack behind a million dollar a month business.",
    "url": "https://www.instagram.com/reel/DceVxlhATxB/"
   },
   {
    "x": 0.8,
    "views": 5570,
    "date": "17 Dec 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "When cash is tight, the pressure makes it hard to think clearly about growth.",
    "url": "https://www.instagram.com/reel/DhDxkZrBg2V/"
   },
   {
    "x": 0.7,
    "views": 5608,
    "date": "21 Aug 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Principle",
    "line": "We don't let just anyone buy this.",
    "url": "https://www.instagram.com/reel/DcT7su9EV6x/"
   },
   {
    "x": 0.7,
    "views": 2623,
    "date": "28 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "Most AI tools give you generic copy and hope for the best.",
    "url": "https://www.instagram.com/reel/DbWCDlkFMhi/"
   },
   {
    "x": 0.7,
    "views": 2424,
    "date": "5 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "You do not need another assistant telling you your direction looks great.",
    "url": "https://www.instagram.com/reel/DbqoPgGElI-/"
   },
   {
    "x": 0.7,
    "views": 6596,
    "date": "7 Sep 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "Option 1 The thing that keeps most operators stuck is not a lack of tactics.",
    "url": "https://www.instagram.com/reel/Dc_fjFjDSE9/"
   },
   {
    "x": 0.6,
    "views": 5312,
    "date": "5 Nov 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A JeremyAi user took her webinar retention from 40% to over 90%.",
    "url": "https://www.instagram.com/reel/DfXhMjAj4e0/"
   },
   {
    "x": 0.6,
    "views": 2306,
    "date": "6 Aug 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "Most AI just reflects your panic back at you.",
    "url": "https://www.instagram.com/reel/DbtTzd1iMRE/"
   },
   {
    "x": 0.6,
    "views": 5168,
    "date": "6 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "He had a churn problem he couldn't solve.",
    "url": "https://www.instagram.com/reel/DadikHqFe4z/"
   },
   {
    "x": 0.6,
    "views": 3242,
    "date": "15 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "JeremyAi isn't the same product it was last month.",
    "url": "https://www.instagram.com/reel/Da0qQLCEXO-/"
   },
   {
    "x": 0.6,
    "views": 2898,
    "date": "20 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A JeremyAi user lifted their show rate 41% just by getting tailored advice on what to say between the book and the call.",
    "url": "https://www.instagram.com/reel/DbBiNj6jN7R/"
   },
   {
    "x": 0.6,
    "views": 4404,
    "date": "31 Aug 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A thousand a month sounds like a lot until you compare it to what one saved client is worth.",
    "url": "https://www.instagram.com/reel/DctkxQxjAb0/"
   },
   {
    "x": 0.5,
    "views": 4761,
    "date": "24 Aug 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "Nobody scales while guessing.",
    "url": "https://www.instagram.com/reel/DcbcVWYDXD9/"
   },
   {
    "x": 0.5,
    "views": 5463,
    "date": "26 Aug 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A sales trainer took her webinar from a 7% booking rate to 25% by doing one thing: exporting the transcript, dropping it...",
    "url": "https://www.instagram.com/reel/DchCYfEjhdF/"
   },
   {
    "x": 0.5,
    "views": 4070,
    "date": "7 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "Unqualified leads kept flooding his calendar and he couldn't figure out why.",
    "url": "https://www.instagram.com/reel/DagD5KADtho/"
   },
   {
    "x": 0.5,
    "views": 4352,
    "date": "8 Sep 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Most people trade hours for outcomes and hit a hard ceiling because there is only one of them.",
    "url": "https://www.instagram.com/reel/DdCY2dlDBdX/"
   },
   {
    "x": 0.4,
    "views": 4477,
    "date": "28 Aug 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Principle",
    "line": "Around 900 people are burning through 1.25 billion tokens a day inside a clone of me.",
    "url": "https://www.instagram.com/reel/Dcl2XfRjFyu/"
   },
   {
    "x": 0.4,
    "views": 3189,
    "date": "9 Jul 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Free advice from strangers costs more than you think.",
    "url": "https://www.instagram.com/reel/DalNgK0iaCG/"
   },
   {
    "x": 0.3,
    "views": 2573,
    "date": "8 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "You're stuck recycling the same three ad angles because creating new ones takes too long.",
    "url": "https://www.instagram.com/reel/DaioucTjAVb/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "23 Nov 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "The real JeremyAi is trained on things you can’t find anywhere online: my DMs, voice notes, consulting call recordings, ...",
    "url": "https://www.instagram.com/reel/DgFwruaoS7A/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "27 Nov 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "Most business owners take weeks to see value from a new tool.",
    "url": "https://www.instagram.com/reel/DgQU8E8wC1z/"
   }
  ]
 },
 {
  "title": "Offer, pricing and messaging",
  "bar": [
   "Offer, pricing and messaging",
   95,
   15,
   "1.03"
  ],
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
   },
   {
    "x": 2.5,
    "views": 14321,
    "date": "9 Dec 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "I’m strongly in favor of showing your price upfront, especially when you sell to wealthy buyers.",
    "url": "https://www.instagram.com/reel/DgvY2h5htsM/"
   },
   {
    "x": 2.5,
    "views": 16327,
    "date": "10 Dec 26",
    "topic": "Authentic personal brand",
    "fmt": "Principle",
    "line": "If you run a personal brand and want to take your face out of the business, think hard before you do it.",
    "url": "https://www.instagram.com/reel/Dgx9nm_hNiz/"
   },
   {
    "x": 2.3,
    "views": 19886,
    "date": "13 Nov 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "If your price is too low, people won’t take you seriously.",
    "url": "https://www.instagram.com/reel/DfsOcSiGYPN/"
   },
   {
    "x": 2.3,
    "views": 17419,
    "date": "7 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Story",
    "line": "Inner Circle started at $1,500 a month.",
    "url": "https://www.instagram.com/reel/DeMohXaCF5H/"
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
    "x": 2.2,
    "views": 18619,
    "date": "2 Sep 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "Weak offers usually solve one problem and stop there.",
    "url": "https://www.instagram.com/reel/DcyoRasCW9h/"
   },
   {
    "x": 2.0,
    "views": 11415,
    "date": "23 Sep 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "People ask me how to get to their first 100K and I tell them straight up that I don't have content for them.",
    "url": "https://www.instagram.com/reel/DdozBQPkT5R/"
   },
   {
    "x": 1.9,
    "views": 11018,
    "date": "8 Dec 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Just offering a monthly option is costing you money.",
    "url": "https://www.instagram.com/reel/DgsmVr4Tfsd/"
   },
   {
    "x": 1.8,
    "views": 7813,
    "date": "1 Dec 26",
    "topic": "Selling the outcome",
    "fmt": "Principle",
    "line": "If you charge thousands a month for software, stop selling it like software.",
    "url": "https://www.instagram.com/reel/DgakzGah3wv/"
   },
   {
    "x": 1.7,
    "views": 7874,
    "date": "17 Aug 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "The reason cold traffic doesn't trust you isn't that you haven't proven yourself enough.",
    "url": "https://www.instagram.com/reel/DcJdD7cCVkV/"
   },
   {
    "x": 1.7,
    "views": 12979,
    "date": "7 Jul 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "You think hiding your price gets more calls booked.",
    "url": "https://www.instagram.com/reel/DafvUhPkRlu/"
   },
   {
    "x": 1.6,
    "views": 9493,
    "date": "30 Sep 26",
    "topic": "Selling the outcome",
    "fmt": "Principle",
    "line": "If someone promises you a guaranteed number, walk away.",
    "url": "https://www.instagram.com/reel/Dd67c1rFCdw/"
   },
   {
    "x": 1.6,
    "views": 12506,
    "date": "30 Oct 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "If you sell a low-ticket offer, build it around getting buyers a result as fast as possible.",
    "url": "https://www.instagram.com/reel/DfIZG5VipZo/"
   },
   {
    "x": 1.6,
    "views": 13580,
    "date": "6 Nov 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "A high price only works when people believe you can deliver at that level, and then you actually do.",
    "url": "https://www.instagram.com/reel/DfZ_KVUjQD6/"
   },
   {
    "x": 1.6,
    "views": 8367,
    "date": "25 Sep 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Front end transactional revenue alone won't carry you to a big number.",
    "url": "https://www.instagram.com/reel/Ddt8ovajHTP/"
   },
   {
    "x": 1.5,
    "views": 9585,
    "date": "6 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "Pricing too low affects both sides of the deal.",
    "url": "https://www.instagram.com/reel/DeKDgyWEmNe/"
   },
   {
    "x": 1.5,
    "views": 5564,
    "date": "27 Nov 26",
    "topic": "Unique mechanism and moat",
    "fmt": "Principle",
    "line": "Every new idea I’ve introduced has gone through the same cycle.",
    "url": "https://www.instagram.com/reel/DgQfVUiQf04/"
   },
   {
    "x": 1.5,
    "views": 10048,
    "date": "10 Sep 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "Charging less to make the yes easier is one of the most expensive habits in business.",
    "url": "https://www.instagram.com/reel/DdHpQpsDbaR/"
   },
   {
    "x": 1.5,
    "views": 13719,
    "date": "26 Jun 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Your message might be perfect.",
    "url": "https://www.instagram.com/reel/DaDd_4sCI5G/"
   },
   {
    "x": 1.4,
    "views": 11303,
    "date": "1 Sep 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "Clients only risk a few thousand upfront with you because that's the amount of confidence your sales process actually ea...",
    "url": "https://www.instagram.com/reel/DcwQcm7CkFs/"
   },
   {
    "x": 1.4,
    "views": 8262,
    "date": "5 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "People value things based on what they paid for them.",
    "url": "https://www.instagram.com/reel/DeHe03DjUZB/"
   },
   {
    "x": 1.3,
    "views": 7850,
    "date": "10 Dec 26",
    "topic": "Unique mechanism and moat",
    "fmt": "Story",
    "line": "This year, two business owners I'd handed million dollar a month trophies to saw their offers shut down.",
    "url": "https://www.instagram.com/reel/Dgxu6zVwPbo/"
   },
   {
    "x": 1.3,
    "views": 9831,
    "date": "1 Sep 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "Sometimes fixing this doesn't mean building something new.",
    "url": "https://www.instagram.com/reel/Dcv76ZQCNtM/"
   },
   {
    "x": 1.3,
    "views": 9620,
    "date": "30 Oct 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Low-ticket buyers won’t buy anything else from you until they’ve gotten value out of what they already bought.",
    "url": "https://www.instagram.com/reel/DfIEfcxFKJw/"
   },
   {
    "x": 1.3,
    "views": 4413,
    "date": "5 Aug 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "You are not attracting the wrong people by accident.",
    "url": "https://www.instagram.com/reel/DbqhbPSEVgK/"
   },
   {
    "x": 1.2,
    "views": 6955,
    "date": "29 Sep 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "Your capacity ceiling can tell you something important about your pricing.",
    "url": "https://www.instagram.com/reel/Dd4I7urgWZF/"
   },
   {
    "x": 1.2,
    "views": 7234,
    "date": "18 Sep 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Before you build your next offer, decide one thing first: is it transactional or recurring?",
    "url": "https://www.instagram.com/reel/Ddbteb4DaWT/"
   },
   {
    "x": 1.2,
    "views": 6512,
    "date": "30 Sep 26",
    "topic": "Selling the outcome",
    "fmt": "Principle",
    "line": "Most people treat marketing and sales like two separate worlds.",
    "url": "https://www.instagram.com/reel/Dd60ogUDH6J/"
   },
   {
    "x": 1.2,
    "views": 7345,
    "date": "14 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "When someone who can easily afford a $10K a month investment hesitates on the price, it usually isn’t about the money.",
    "url": "https://www.instagram.com/reel/Dee3xM_jrWu/"
   },
   {
    "x": 1.2,
    "views": 11833,
    "date": "23 Oct 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "The best way to land bigger clients is to go all out for the ones you already have.",
    "url": "https://www.instagram.com/reel/De2XdRSlC5E/"
   },
   {
    "x": 1.2,
    "views": 7102,
    "date": "13 Oct 26",
    "topic": "Authentic personal brand",
    "fmt": "Principle",
    "line": "There’s a whole wave of copycat personal brands out there, built by people trying to sound and act like someone else’s s...",
    "url": "https://www.instagram.com/reel/DecZzLIjvYD/"
   },
   {
    "x": 1.1,
    "views": 4808,
    "date": "27 Nov 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "If you reveal your price, make sure everyone already knows it.",
    "url": "https://www.instagram.com/reel/DgQKtZLow1p/"
   },
   {
    "x": 1.1,
    "views": 8762,
    "date": "31 Aug 26",
    "topic": "Churn and retention",
    "fmt": "Principle",
    "line": "Churn is a delivery problem wearing a marketing costume.",
    "url": "https://www.instagram.com/reel/DctXA_eDV3h/"
   },
   {
    "x": 1.1,
    "views": 7528,
    "date": "14 Oct 26",
    "topic": "Selling the outcome",
    "fmt": "Story",
    "line": "I put a call to action in almost everything I make.",
    "url": "https://www.instagram.com/reel/DefFflmkwoy/"
   },
   {
    "x": 1.1,
    "views": 7278,
    "date": "23 Nov 26",
    "topic": "Who it is for",
    "fmt": "Story",
    "line": "The number in your headline decides who shows up.",
    "url": "https://www.instagram.com/reel/DgGMFhghZ58/"
   },
   {
    "x": 1.1,
    "views": 8678,
    "date": "5 Nov 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "Charging more doesn’t only raise your revenue.",
    "url": "https://www.instagram.com/reel/DfXaYFplLIp/"
   },
   {
    "x": 1.1,
    "views": 6310,
    "date": "9 Oct 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Every customer you sell to gets a say in your reputation.",
    "url": "https://www.instagram.com/reel/DeSGrFtCQCi/"
   },
   {
    "x": 1.0,
    "views": 5838,
    "date": "4 Dec 26",
    "topic": "Unique mechanism and moat",
    "fmt": "Principle",
    "line": "When you introduce a new idea to your market, simplify how you talk about it.",
    "url": "https://www.instagram.com/reel/Dgig6MsvR0F/"
   },
   {
    "x": 1.0,
    "views": 6065,
    "date": "25 Nov 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "Whether you show your price before the sales call comes down to one question: do you want more calls that are less quali...",
    "url": "https://www.instagram.com/reel/DgLBL1zOfpp/"
   },
   {
    "x": 1.0,
    "views": 9034,
    "date": "17 Nov 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "If you’ve been stuck at a few hundred thousand a month, you probably only have one front door.",
    "url": "https://www.instagram.com/reel/Df2od53t-gs/"
   },
   {
    "x": 1.0,
    "views": 8310,
    "date": "4 Nov 26",
    "topic": "Pricing and charging more",
    "fmt": "Story",
    "line": "Your price tells the market who your offer is for.",
    "url": "https://www.instagram.com/reel/DfU1SuknKeH/"
   },
   {
    "x": 1.0,
    "views": 8021,
    "date": "29 Oct 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Your entry price sets the floor for your AOV.",
    "url": "https://www.instagram.com/reel/DfFYw0VCZKC/"
   },
   {
    "x": 1.0,
    "views": 8808,
    "date": "16 Nov 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Your highest priced offer might be doing its best work by making everything else easier to sell.",
    "url": "https://www.instagram.com/reel/DfzvLVVCRxe/"
   },
   {
    "x": 1.0,
    "views": 10440,
    "date": "27 Aug 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Everything you put out should say who it's for and who it isn't.",
    "url": "https://www.instagram.com/reel/DcjKuHqDF8M/"
   },
   {
    "x": 1.0,
    "views": 10513,
    "date": "26 Aug 26",
    "topic": "Messaging to pain",
    "fmt": "Principle",
    "line": "When you talk about everything your product can do, you sound like nobody in particular.",
    "url": "https://www.instagram.com/reel/Dcgs1BbCc6L/"
   },
   {
    "x": 1.0,
    "views": 7746,
    "date": "29 Oct 26",
    "topic": "Churn and retention",
    "fmt": "Principle",
    "line": "Setting your goals by industry averages is a mistake.",
    "url": "https://www.instagram.com/reel/DfFRxT9jAqx/"
   },
   {
    "x": 0.9,
    "views": 6432,
    "date": "6 Oct 26",
    "topic": "Selling the outcome",
    "fmt": "Story",
    "line": "A founder was selling a $4K program teaching people to become creators who land brand deals.",
    "url": "https://www.instagram.com/reel/DeKRV9ujXbL/"
   },
   {
    "x": 0.9,
    "views": 11693,
    "date": "19 Oct 26",
    "topic": "Upsells and LTV",
    "fmt": "Story",
    "line": "I sat down with a business doing about $600,000 a month entirely from a subscription under $100 a month.",
    "url": "https://www.instagram.com/reel/Dero24kG3GX/"
   },
   {
    "x": 0.9,
    "views": 9169,
    "date": "25 Jun 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "Before you blow up your offer, ask yourself if you've actually exhausted every messaging angle.",
    "url": "https://www.instagram.com/reel/DaBKXKGgV_t/"
   },
   {
    "x": 0.9,
    "views": 7376,
    "date": "30 Oct 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Just because you have something to sell someone doesn’t mean you should sell it to them.",
    "url": "https://www.instagram.com/reel/DfISOZaglVz/"
   },
   {
    "x": 0.9,
    "views": 8515,
    "date": "28 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "One of the clearest signs you’re undercharging is a close rate that’s too high.",
    "url": "https://www.instagram.com/reel/DfCz3dxCrZp/"
   },
   {
    "x": 0.9,
    "views": 5180,
    "date": "12 Oct 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "Most businesses sell their offer from one angle.",
    "url": "https://www.instagram.com/reel/DeZgmLKiQwH/"
   },
   {
    "x": 0.8,
    "views": 5072,
    "date": "24 Nov 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Turning away the wrong client is just as important as closing the right one.",
    "url": "https://www.instagram.com/reel/DgIw7TFhjIx/"
   },
   {
    "x": 0.8,
    "views": 6247,
    "date": "7 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "Your price should be high enough that buyers take it seriously.",
    "url": "https://www.instagram.com/reel/DeM2NOGD_rW/"
   },
   {
    "x": 0.8,
    "views": 4943,
    "date": "17 Sep 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "How much money you can make is tied directly to the problems you're able to solve for people.",
    "url": "https://www.instagram.com/reel/DdZq2H1jICW/"
   },
   {
    "x": 0.8,
    "views": 7450,
    "date": "25 Jun 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "Your business is growing but your messaging is stuck talking to the same person it always has.",
    "url": "https://www.instagram.com/reel/DaBbi7ulEcL/"
   },
   {
    "x": 0.8,
    "views": 6553,
    "date": "28 Oct 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Most low-ticket to high-ticket funnels go wrong right away.",
    "url": "https://www.instagram.com/reel/DfDIj3JiKr4/"
   },
   {
    "x": 0.8,
    "views": 6795,
    "date": "9 Nov 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "If you’ve switched to a new offer, should you promote it to the audience you built for the old one?",
    "url": "https://www.instagram.com/reel/Dfhtj5qkrpk/"
   },
   {
    "x": 0.8,
    "views": 4498,
    "date": "25 Nov 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "When I break down a business to find its biggest growth lever, I start with who they’re trying to sell to and whether th...",
    "url": "https://www.instagram.com/reel/DgLIB-aiepu/"
   },
   {
    "x": 0.8,
    "views": 4965,
    "date": "11 Sep 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "The instinct when you hear a number is to immediately say nobody would pay that.",
    "url": "https://www.instagram.com/reel/DdJ5F9pAsV6/"
   },
   {
    "x": 0.7,
    "views": 4639,
    "date": "7 Oct 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "If you only know one way to describe what you sell, you're only reaching the people who think like you.",
    "url": "https://www.instagram.com/reel/DeNK1aYFVXl/"
   },
   {
    "x": 0.7,
    "views": 8017,
    "date": "20 Oct 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "If every step of your marketing and sales is struggling and no best practice seems to help, the problem probably isn’t y...",
    "url": "https://www.instagram.com/reel/DeuGkv9kkjv/"
   },
   {
    "x": 0.7,
    "views": 7444,
    "date": "25 Jun 26",
    "topic": "Messaging to pain",
    "fmt": "Principle",
    "line": "Your audience isn't ignoring you because they don't need what you sell.",
    "url": "https://www.instagram.com/reel/DaA5MBzDXi4/"
   },
   {
    "x": 0.7,
    "views": 3197,
    "date": "27 Nov 26",
    "topic": "Unique mechanism and moat",
    "fmt": "Principle",
    "line": "Every strategy that works eventually gets copied.",
    "url": "https://www.instagram.com/reel/DgQRnTZBRi8/"
   },
   {
    "x": 0.7,
    "views": 5779,
    "date": "10 Nov 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "It's much easier to help a business that's already doing well grow even more than it is to help someone under $100K a mo...",
    "url": "https://www.instagram.com/reel/Dfk0s20mxN8/"
   },
   {
    "x": 0.7,
    "views": 3005,
    "date": "1 Dec 26",
    "topic": "Selling the outcome",
    "fmt": "Principle",
    "line": "When your marketing doesn’t connect, it’s often because the promise and the product feel misaligned.",
    "url": "https://www.instagram.com/reel/Dgayd51I7hx/"
   },
   {
    "x": 0.7,
    "views": 3877,
    "date": "23 Sep 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Most companies limit themselves to whatever sits inside their own offer stack.",
    "url": "https://www.instagram.com/reel/DdpHqcyguuX/"
   },
   {
    "x": 0.7,
    "views": 6384,
    "date": "26 Oct 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "I’m very pro revealing your price, especially when you’re selling to wealthy buyers.",
    "url": "https://www.instagram.com/reel/De-F4L5jZQ7/"
   },
   {
    "x": 0.6,
    "views": 4556,
    "date": "14 Dec 26",
    "topic": "Messaging to pain",
    "fmt": "Principle",
    "line": "You can find your strongest messaging angle before you spend a dollar on ads.",
    "url": "https://www.instagram.com/reel/Dg8Q4EHhGQ1/"
   },
   {
    "x": 0.6,
    "views": 4542,
    "date": "10 Sep 26",
    "topic": "Selling the outcome",
    "fmt": "Principle",
    "line": "Strip away everything and your job is simple.",
    "url": "https://www.instagram.com/reel/DdHiemDDXG7/"
   },
   {
    "x": 0.6,
    "views": 4812,
    "date": "10 Sep 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "If your business survives on the leftovers of bigger players, that's not necessarily wrong.",
    "url": "https://www.instagram.com/reel/DdHbmUJjWxV/"
   },
   {
    "x": 0.6,
    "views": 5193,
    "date": "3 Nov 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Every decision I make in my business is built around longevity.",
    "url": "https://www.instagram.com/reel/DfSeiEajqJs/"
   },
   {
    "x": 0.6,
    "views": 3623,
    "date": "23 Sep 26",
    "topic": "Churn and retention",
    "fmt": "Story",
    "line": "The clock starts the moment someone buys.",
    "url": "https://www.instagram.com/reel/Ddo58khiLZy/"
   },
   {
    "x": 0.6,
    "views": 4500,
    "date": "16 Dec 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "How much you can spend to acquire a customer depends on what happens after the first sale.",
    "url": "https://www.instagram.com/reel/DhBaXasxN9D/"
   },
   {
    "x": 0.6,
    "views": 4680,
    "date": "2 Nov 26",
    "topic": "Unique mechanism and moat",
    "fmt": "Principle",
    "line": "Every business needs a moat, something defensible that makes you hard to compete with.",
    "url": "https://www.instagram.com/reel/DfP5sTQkUDw/"
   },
   {
    "x": 0.6,
    "views": 7009,
    "date": "19 Oct 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "In marketing today, there’s barely a middle class left.",
    "url": "https://www.instagram.com/reel/Der9dGhD67G/"
   },
   {
    "x": 0.6,
    "views": 5268,
    "date": "7 Sep 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "Most people believe expanding a niche has to be gradual.",
    "url": "https://www.instagram.com/reel/DdAB1niIwTN/"
   },
   {
    "x": 0.6,
    "views": 5184,
    "date": "19 Nov 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Your brand doesn’t have to win over everyone.",
    "url": "https://www.instagram.com/reel/Df7yGUoP7ET/"
   },
   {
    "x": 0.5,
    "views": 6608,
    "date": "19 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "If your offer is about helping people make money, the right question isn’t what your price is.",
    "url": "https://www.instagram.com/reel/DesEQvpDPdF/"
   },
   {
    "x": 0.5,
    "views": 4671,
    "date": "20 Nov 26",
    "topic": "Pricing and charging more",
    "fmt": "Story",
    "line": "Most businesses try to get every prospect to say yes.",
    "url": "https://www.instagram.com/reel/Df-W3fmBRxg/"
   },
   {
    "x": 0.5,
    "views": 4684,
    "date": "24 Aug 26",
    "topic": "Messaging to pain",
    "fmt": "Principle",
    "line": "Specificity is the difference between a claim people believe and a claim people question.",
    "url": "https://www.instagram.com/reel/DcbjQ66iLfe/"
   },
   {
    "x": 0.5,
    "views": 3373,
    "date": "17 Dec 26",
    "topic": "Upsells and LTV",
    "fmt": "Story",
    "line": "Founders often avoid launching a premium upsell because only a tiny percentage of customers would ever buy it.",
    "url": "https://www.instagram.com/reel/DhD_RecBbnx/"
   },
   {
    "x": 0.4,
    "views": 4420,
    "date": "24 Jun 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "You picked a message so narrow that only a fraction of your market responds to it.",
    "url": "https://www.instagram.com/reel/DZ-pCRuDXpw/"
   },
   {
    "x": 0.3,
    "views": 2155,
    "date": "24 Nov 26",
    "topic": "Messaging to pain",
    "fmt": "Principle",
    "line": "Most people who overcomplicate content have one of two problems.",
    "url": "https://www.instagram.com/reel/DgIjL3Ns2hP/"
   },
   {
    "x": 0.3,
    "views": 1934,
    "date": "16 Dec 26",
    "topic": "Offer strength",
    "fmt": "Principle",
    "line": "If your revenue has been flat for months, more effort alone usually won't break it.",
    "url": "https://www.instagram.com/reel/DhBF2jUhJ9l/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "3 Dec 26",
    "topic": "Authentic personal brand",
    "fmt": "Principle",
    "line": "If you only copy people in your niche who are already ahead of you, you’ll always stay behind them.",
    "url": "https://www.instagram.com/reel/DgfgnQesMma/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "3 Dec 26",
    "topic": "Unique mechanism and moat",
    "fmt": "Principle",
    "line": "If a customer could build your product themselves, or find the same thing anywhere, you’ll struggle to justify your pric...",
    "url": "https://www.instagram.com/reel/Dgf1Lfahsav/"
   }
  ]
 },
 {
  "title": "Mindset and operator habits",
  "bar": [
   "Mindset and operator habits",
   131,
   15,
   "0.91"
  ],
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
   },
   {
    "x": 2.9,
    "views": 25544,
    "date": "8 Nov 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Get Richer",
    "url": "https://www.instagram.com/reel/DffRNfWxDEo/"
   },
   {
    "x": 2.8,
    "views": 17942,
    "date": "1 Oct 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Must get richer follow for more @jeremy",
    "url": "https://www.instagram.com/reel/Dd90301ivsM/"
   },
   {
    "x": 2.8,
    "views": 23648,
    "date": "13 Nov 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Make it happen",
    "url": "https://www.instagram.com/reel/Dfqq-2DRCqH/"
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
    "x": 2.6,
    "views": 13834,
    "date": "25 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "The pattern I see most often in the 100 to 300K a month range is people who genuinely feel busy, engaged, and overwhelme...",
    "url": "https://www.instagram.com/reel/Ddt129ODKq0/"
   },
   {
    "x": 2.6,
    "views": 15451,
    "date": "12 Oct 26",
    "topic": "Speed and execution",
    "fmt": "Story",
    "line": "Japan has rebuilt a collapsed road in a matter of days.",
    "url": "https://www.instagram.com/reel/DeZ098ejbmj/"
   },
   {
    "x": 2.5,
    "views": 14411,
    "date": "29 Sep 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "There’s a point where making more money stops being about buying more stuff.",
    "url": "https://www.instagram.com/reel/Dd4PzWBjmT1/"
   },
   {
    "x": 2.2,
    "views": 23329,
    "date": "27 Aug 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "Ask yourself what the real block is.",
    "url": "https://www.instagram.com/reel/DcjYdBljbHw/"
   },
   {
    "x": 2.2,
    "views": 11713,
    "date": "4 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "Some of my staff are wealthier than founders I coach who make $100K to $300K a month.",
    "url": "https://www.instagram.com/reel/DgiMQAdta5k/"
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
    "x": 2.1,
    "views": 23191,
    "date": "19 Oct 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "When something sounds overpriced, it’s usually because you can’t see everything that goes into it.",
    "url": "https://www.instagram.com/reel/Derh_GjGDCM/"
   },
   {
    "x": 2.0,
    "views": 17211,
    "date": "3 Sep 26",
    "topic": "Honesty with numbers",
    "fmt": "Story",
    "line": "Ask yourself how often you say you want to get richer.",
    "url": "https://www.instagram.com/reel/Dc1TNLZCSL3/"
   },
   {
    "x": 2.0,
    "views": 12135,
    "date": "18 Sep 26",
    "topic": "Why scale now",
    "fmt": "Principle",
    "line": "The reason to build a business instead of taking a job is speed.",
    "url": "https://www.instagram.com/reel/DdcI2NWAILH/"
   },
   {
    "x": 1.9,
    "views": 10804,
    "date": "19 Aug 26",
    "topic": "Scaling through discomfort",
    "fmt": "Principle",
    "line": "The moment your responsibility increases, something in your brain tells you to protect what you've got and take less ris...",
    "url": "https://www.instagram.com/reel/DcOkWGJDZAl/"
   },
   {
    "x": 1.9,
    "views": 16160,
    "date": "12 Nov 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "Your goals don’t have to match mine, but you should stop hiding them.",
    "url": "https://www.instagram.com/reel/DfpwhiegbQJ/"
   },
   {
    "x": 1.9,
    "views": 18827,
    "date": "22 Oct 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "How did I know $100K to $300K a month wasn’t enough?",
    "url": "https://www.instagram.com/reel/DezQWeMDJ_X/"
   },
   {
    "x": 1.9,
    "views": 16862,
    "date": "19 Nov 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "If your inner vision of yourself keeps growing while your outside world stays the same, eventually it stops feeling real...",
    "url": "https://www.instagram.com/reel/Df7dhDDh6EM/"
   },
   {
    "x": 1.8,
    "views": 12376,
    "date": "14 Oct 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "I’ve believed in identity shift for a long time.",
    "url": "https://www.instagram.com/reel/DefMU09DHzr/"
   },
   {
    "x": 1.8,
    "views": 16973,
    "date": "23 Oct 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Not every day is going to be a good day, and that’s fine.",
    "url": "https://www.instagram.com/reel/De2QoItiFW2/"
   },
   {
    "x": 1.7,
    "views": 9445,
    "date": "14 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Scarcity is not about money.",
    "url": "https://www.instagram.com/reel/DdRuyu5DTmq/"
   },
   {
    "x": 1.6,
    "views": 14339,
    "date": "9 Nov 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "Few things feel worse than being smaller than a price tag.",
    "url": "https://www.instagram.com/reel/Dfh7VZZiT-g/"
   },
   {
    "x": 1.6,
    "views": 9508,
    "date": "29 Sep 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "One of the biggest advantages you can develop is the ability to look at yourself from the outside.",
    "url": "https://www.instagram.com/reel/Dd4dghJCbUh/"
   },
   {
    "x": 1.6,
    "views": 5586,
    "date": "6 Aug 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "Three levels of marketer.",
    "url": "https://www.instagram.com/reel/DbtOSjbD-e2/"
   },
   {
    "x": 1.6,
    "views": 12659,
    "date": "9 Sep 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Most people looking for more discipline are actually looking for a better reason.",
    "url": "https://www.instagram.com/reel/DdE9sL6FHGq/"
   },
   {
    "x": 1.5,
    "views": 13692,
    "date": "2 Sep 26",
    "topic": "Why scale now",
    "fmt": "Principle",
    "line": "Everybody has an earning window.",
    "url": "https://www.instagram.com/reel/Dcy8NzPiL83/"
   },
   {
    "x": 1.5,
    "views": 14767,
    "date": "26 Oct 26",
    "topic": "Motivation and discipline",
    "fmt": "Story",
    "line": "The real reason most people want to get richer is usually something selfish they’d never say out loud.",
    "url": "https://www.instagram.com/reel/De9jjgXDNUI/"
   },
   {
    "x": 1.5,
    "views": 7935,
    "date": "24 Sep 26",
    "topic": "Not overreacting to results",
    "fmt": "Principle",
    "line": "A lot of business owners give up on something that was working fine.",
    "url": "https://www.instagram.com/reel/DdrsfCVAYfJ/"
   },
   {
    "x": 1.5,
    "views": 8416,
    "date": "14 Sep 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "I've watched people at 200 to 400K a month stall out completely, and it's almost never a strategy problem.",
    "url": "https://www.instagram.com/reel/DdR1oRZgGfh/"
   },
   {
    "x": 1.5,
    "views": 9187,
    "date": "1 Oct 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "Nothing changes inside your head.",
    "url": "https://www.instagram.com/reel/Dd9Zbj7CIiw/"
   },
   {
    "x": 1.4,
    "views": 14490,
    "date": "22 Oct 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "There are probably things you should be telling your clients right now that you’re holding back.",
    "url": "https://www.instagram.com/reel/Dezk9l-nbrL/"
   },
   {
    "x": 1.4,
    "views": 9698,
    "date": "15 Oct 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "Your identity should stay ahead of your circumstances.",
    "url": "https://www.instagram.com/reel/DehPEjIibQI/"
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
    "x": 1.4,
    "views": 8050,
    "date": "17 Sep 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "Every business owner is taking risks with their money.",
    "url": "https://www.instagram.com/reel/DdZdL5qjTzh/"
   },
   {
    "x": 1.4,
    "views": 9538,
    "date": "16 Dec 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Let’s Get Richer",
    "url": "https://www.instagram.com/reel/DhBt05pROs8/"
   },
   {
    "x": 1.3,
    "views": 7184,
    "date": "25 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Give yourself a time constraint and your brain immediately starts solving for how to hit the outcome inside it.",
    "url": "https://www.instagram.com/reel/DduKYCQCbRx/"
   },
   {
    "x": 1.3,
    "views": 11448,
    "date": "18 Nov 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "The things keeping a business small are usually obvious from the outside and invisible from the inside.",
    "url": "https://www.instagram.com/reel/Df44svqlzwK/"
   },
   {
    "x": 1.3,
    "views": 12810,
    "date": "21 Oct 26",
    "topic": "Why scale now",
    "fmt": "Principle",
    "line": "Michael Jordan doesn’t put in the effort today that he did at the peak of his career, and he doesn’t have to.",
    "url": "https://www.instagram.com/reel/DexAMzhj3bS/"
   },
   {
    "x": 1.2,
    "views": 9540,
    "date": "2 Nov 26",
    "topic": "Getting outside diagnosis",
    "fmt": "Principle",
    "line": "Nobody tells you this about helping people get results: half the job is strategy and tactics.",
    "url": "https://www.instagram.com/reel/DfQAk2iEZve/"
   },
   {
    "x": 1.2,
    "views": 10211,
    "date": "16 Nov 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "The founders who grow fastest talk about money openly.",
    "url": "https://www.instagram.com/reel/Dfz83nbgOL8/"
   },
   {
    "x": 1.2,
    "views": 6635,
    "date": "12 Oct 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Most of the scarcity people feel isn’t real.",
    "url": "https://www.instagram.com/reel/DeaCt76kUBk/"
   },
   {
    "x": 1.1,
    "views": 6450,
    "date": "22 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Waiting for total certainty before you act is one of the most expensive habits in business.",
    "url": "https://www.instagram.com/reel/Ddmi252AOnR/"
   },
   {
    "x": 1.1,
    "views": 11107,
    "date": "22 Oct 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "Plenty of things are marketed as scarce, and yet everyone I know in Miami seems to have one.",
    "url": "https://www.instagram.com/reel/DezXNZKFORn/"
   },
   {
    "x": 1.1,
    "views": 6664,
    "date": "8 Oct 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "If you don't know your actual numbers, you're not making decisions.",
    "url": "https://www.instagram.com/reel/DePvzEniiiD/"
   },
   {
    "x": 1.1,
    "views": 11483,
    "date": "27 Aug 26",
    "topic": "Focus and thinking time",
    "fmt": "Story",
    "line": "I asked a founder how much of his day is proactive.",
    "url": "https://www.instagram.com/reel/DcjRnUmAG2N/"
   },
   {
    "x": 1.1,
    "views": 8631,
    "date": "2 Nov 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "Most people need far more money than they think, and most of them have never even done the math.",
    "url": "https://www.instagram.com/reel/DfQHbaEDUga/"
   },
   {
    "x": 1.1,
    "views": 5746,
    "date": "25 Sep 26",
    "topic": "Scaling through discomfort",
    "fmt": "Story",
    "line": "Most people carry a belief that as responsibility grows, risk has to shrink.",
    "url": "https://www.instagram.com/reel/DduDjJRjdTT/"
   },
   {
    "x": 1.0,
    "views": 6057,
    "date": "17 Sep 26",
    "topic": "Identity and beliefs",
    "fmt": "Story",
    "line": "The more roles you take on, the easier it is to give each one a watered-down version of yourself.",
    "url": "https://www.instagram.com/reel/DdZWS3Rjeo8/"
   },
   {
    "x": 1.0,
    "views": 6101,
    "date": "28 Sep 26",
    "topic": "Scaling through discomfort",
    "fmt": "Principle",
    "line": "If you only perform when your back is against the wall, that wears on you over time.",
    "url": "https://www.instagram.com/reel/Dd14y05lXjL/"
   },
   {
    "x": 1.0,
    "views": 8750,
    "date": "5 Nov 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Pick a pace and commit to it.",
    "url": "https://www.instagram.com/reel/DfX12YQnJz_/"
   },
   {
    "x": 1.0,
    "views": 8243,
    "date": "11 Nov 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Once you start feeling big, your growth slows down.",
    "url": "https://www.instagram.com/reel/DfnE6BVlJZH/"
   },
   {
    "x": 1.0,
    "views": 6129,
    "date": "30 Sep 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "Million dollar months feel huge until you zoom out.",
    "url": "https://www.instagram.com/reel/Dd7CVV2jIr3/"
   },
   {
    "x": 1.0,
    "views": 8827,
    "date": "13 Nov 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "There’s a lot of advice right now telling people to stay small, and I think it holds people back.",
    "url": "https://www.instagram.com/reel/DfsAueYCV2z/"
   },
   {
    "x": 1.0,
    "views": 8100,
    "date": "3 Nov 26",
    "topic": "Honesty with numbers",
    "fmt": "Story",
    "line": "I don’t lie to myself about my numbers, ever.",
    "url": "https://www.instagram.com/reel/DfSzFVXlNvF/"
   },
   {
    "x": 1.0,
    "views": 3589,
    "date": "12 Aug 26",
    "topic": "Getting outside diagnosis",
    "fmt": "Principle",
    "line": "The reason your results are all over the place is that your inputs are.",
    "url": "https://www.instagram.com/reel/Db8jPBAk8HP/"
   },
   {
    "x": 0.9,
    "views": 7193,
    "date": "29 Oct 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "A bigger goal with a tighter deadline forces you into completely different moves than a small goal with no deadline.",
    "url": "https://www.instagram.com/reel/DfF0NRqEoSu/"
   },
   {
    "x": 0.9,
    "views": 8495,
    "date": "24 Aug 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "Complaining is the first skill you ever learn and the last one you should keep.",
    "url": "https://www.instagram.com/reel/DcbqDDSiWKv/"
   },
   {
    "x": 0.9,
    "views": 4727,
    "date": "18 Aug 26",
    "topic": "Not overreacting to results",
    "fmt": "Principle",
    "line": "You've convinced yourself you know when to intervene.",
    "url": "https://www.instagram.com/reel/DcMbu2Sj97D/"
   },
   {
    "x": 0.9,
    "views": 5407,
    "date": "22 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Your goals should match the stage of life you're actually in.",
    "url": "https://www.instagram.com/reel/DdmcAMCjhpV/"
   },
   {
    "x": 0.9,
    "views": 8282,
    "date": "27 Oct 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "Before you set a revenue goal, do the math on what it takes.",
    "url": "https://www.instagram.com/reel/DfAIWAQDU1x/"
   },
   {
    "x": 0.9,
    "views": 7731,
    "date": "5 Nov 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Anything that takes your time, effort, or money has to earn its place.",
    "url": "https://www.instagram.com/reel/DfX8t4QCEvE/"
   },
   {
    "x": 0.9,
    "views": 4830,
    "date": "24 Sep 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Getting richer is never only about the money.",
    "url": "https://www.instagram.com/reel/DdrezBaDNI-/"
   },
   {
    "x": 0.9,
    "views": 4272,
    "date": "3 Dec 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "When your business already has great revenue and strong margins, it’s easy to tolerate inefficiencies you’d never accept...",
    "url": "https://www.instagram.com/reel/DgfuZyFusHy/"
   },
   {
    "x": 0.9,
    "views": 5705,
    "date": "18 Sep 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "A lot of business owners chase a big net worth number without ever working out what that number would actually pay them ...",
    "url": "https://www.instagram.com/reel/DdcB7g-EWn5/"
   },
   {
    "x": 0.9,
    "views": 5148,
    "date": "12 Oct 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "The reason that got you started won’t carry you forever.",
    "url": "https://www.instagram.com/reel/DeZ74lUD1mS/"
   },
   {
    "x": 0.9,
    "views": 5110,
    "date": "9 Oct 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "The habits that grow your business can’t depend on how busy you are.",
    "url": "https://www.instagram.com/reel/DeSNh3fjXZb/"
   },
   {
    "x": 0.9,
    "views": 6916,
    "date": "9 Sep 26",
    "topic": "Scaling through discomfort",
    "fmt": "Principle",
    "line": "The scariest part of a slow month is that it was decided a while ago.",
    "url": "https://www.instagram.com/reel/DdE20oUDSmy/"
   },
   {
    "x": 0.9,
    "views": 8717,
    "date": "20 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Shiny object syndrome usually isn’t a discipline problem.",
    "url": "https://www.instagram.com/reel/DeubX38lG2B/"
   },
   {
    "x": 0.8,
    "views": 4909,
    "date": "28 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Take pride in saying no far more often than you say yes.",
    "url": "https://www.instagram.com/reel/Dd1_jq3jWwR/"
   },
   {
    "x": 0.8,
    "views": 5188,
    "date": "8 Oct 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Every week, ask yourself one question: what could take my business down right now?",
    "url": "https://www.instagram.com/reel/DePh0R4jMKt/"
   },
   {
    "x": 0.8,
    "views": 5029,
    "date": "29 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "The ideas that would change your business the most are usually the ones you don't even know exist yet.",
    "url": "https://www.instagram.com/reel/Dd4kbZakbOP/"
   },
   {
    "x": 0.8,
    "views": 6470,
    "date": "29 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Some of the worst decisions in business happen when you’re being pulled in ten directions at once.",
    "url": "https://www.instagram.com/reel/DfFfnFGj5Eq/"
   },
   {
    "x": 0.8,
    "views": 4825,
    "date": "22 Sep 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Most people wait to feel confident before they take action.",
    "url": "https://www.instagram.com/reel/DdmORPgjerw/"
   },
   {
    "x": 0.8,
    "views": 4817,
    "date": "22 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Extra time doesn't usually get spent on extra work.",
    "url": "https://www.instagram.com/reel/DdmVJSDDMGB/"
   },
   {
    "x": 0.8,
    "views": 4907,
    "date": "14 Oct 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "When you’re great at something, you forget what it feels like to be bad at it.",
    "url": "https://www.instagram.com/reel/DeeqAgogUNT/"
   },
   {
    "x": 0.8,
    "views": 5072,
    "date": "1 Oct 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "The version of you that got you here isn't the version that gets you to the next level.",
    "url": "https://www.instagram.com/reel/Dd9t-gFj5Ds/"
   },
   {
    "x": 0.8,
    "views": 6141,
    "date": "6 Oct 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "The higher you climb financially, the more routine matters.",
    "url": "https://www.instagram.com/reel/DeKmBObj1-g/"
   },
   {
    "x": 0.8,
    "views": 5267,
    "date": "18 Sep 26",
    "topic": "Scaling through discomfort",
    "fmt": "Principle",
    "line": "Both success and decline are lagging indicators.",
    "url": "https://www.instagram.com/reel/DdcPs0XAa8n/"
   },
   {
    "x": 0.8,
    "views": 5167,
    "date": "11 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "You cannot pursue an opportunity you cannot see, and you cannot see it without the information that makes it visible.",
    "url": "https://www.instagram.com/reel/DdKHRxWDbMd/"
   },
   {
    "x": 0.8,
    "views": 6930,
    "date": "13 Nov 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "Every company runs on a narrative: the story the team tells itself and each other, and the story decisions get made from...",
    "url": "https://www.instagram.com/reel/DfscP1wCoH7/"
   },
   {
    "x": 0.8,
    "views": 6398,
    "date": "9 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "The unexplored part of the map is the whole point of the game.",
    "url": "https://www.instagram.com/reel/DdFEgblDl4u/"
   },
   {
    "x": 0.8,
    "views": 7149,
    "date": "28 Oct 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "Every time I speak to a group, my goal is the same: share whatever has the best chance of moving you in the right direct...",
    "url": "https://www.instagram.com/reel/DfDBtdjjs7C/"
   },
   {
    "x": 0.8,
    "views": 4904,
    "date": "2 Oct 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "How you interpret a setback decides what you do next.",
    "url": "https://www.instagram.com/reel/DeAFDcMDQXp/"
   },
   {
    "x": 0.8,
    "views": 6424,
    "date": "3 Nov 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "You’ll never have complete certainty before a big move, and you don’t need it.",
    "url": "https://www.instagram.com/reel/DfSsOBOmS8S/"
   },
   {
    "x": 0.8,
    "views": 4722,
    "date": "8 Dec 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "If you don’t decide who you need to be at each level of growth, your subconscious will decide for you.",
    "url": "https://www.instagram.com/reel/Dgs0HWMFn9K/"
   },
   {
    "x": 0.7,
    "views": 5634,
    "date": "12 Nov 26",
    "topic": "Scaling through discomfort",
    "fmt": "Principle",
    "line": "Hitting $1M a month is much harder than most people admit.",
    "url": "https://www.instagram.com/reel/Dfpb5wigSKm/"
   },
   {
    "x": 0.7,
    "views": 4783,
    "date": "1 Oct 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "Every owner carries a story about what's happened in their business, and that story quietly drives every decision they m...",
    "url": "https://www.instagram.com/reel/Dd9nJaCD-hc/"
   },
   {
    "x": 0.7,
    "views": 4544,
    "date": "17 Sep 26",
    "topic": "Scaling through discomfort",
    "fmt": "Principle",
    "line": "When you're stretched thin, the first instinct is to shut things down and pull back before you let anyone down.",
    "url": "https://www.instagram.com/reel/DdZkBGxiGe2/"
   },
   {
    "x": 0.7,
    "views": 7737,
    "date": "22 Oct 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Before you test anything, answer four questions.",
    "url": "https://www.instagram.com/reel/Dezr3RJAZ8n/"
   },
   {
    "x": 0.7,
    "views": 3843,
    "date": "24 Sep 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "Most high performers aren't chasing a number.",
    "url": "https://www.instagram.com/reel/DdrlortFWlM/"
   },
   {
    "x": 0.7,
    "views": 5890,
    "date": "11 Dec 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Focus isn't about how many businesses you run.",
    "url": "https://www.instagram.com/reel/Dg0iek8ha6u/"
   },
   {
    "x": 0.7,
    "views": 7321,
    "date": "22 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Your attention naturally drifts toward the parts of the business you already know how to handle.",
    "url": "https://www.instagram.com/reel/DezeC8cDz0i/"
   },
   {
    "x": 0.7,
    "views": 5910,
    "date": "12 Nov 26",
    "topic": "Focus and thinking time",
    "fmt": "Story",
    "line": "Whatever you stop paying attention to in your business will start to shrink.",
    "url": "https://www.instagram.com/reel/Dfp3ZeDCZ0q/"
   },
   {
    "x": 0.7,
    "views": 6327,
    "date": "19 Nov 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "Million dollar months are rare, and I’ll never pretend otherwise.",
    "url": "https://www.instagram.com/reel/Df748RfC2qU/"
   },
   {
    "x": 0.7,
    "views": 3944,
    "date": "7 Dec 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "Your standards quietly drop to whatever your environment tolerates.",
    "url": "https://www.instagram.com/reel/DgqIZzJyh9H/"
   },
   {
    "x": 0.7,
    "views": 4399,
    "date": "21 Sep 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "You don't need to feel ready to take the next step in your business.",
    "url": "https://www.instagram.com/reel/Ddjpk4WAdBa/"
   },
   {
    "x": 0.7,
    "views": 4228,
    "date": "9 Oct 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "Half committing to an idea guarantees half the creativity.",
    "url": "https://www.instagram.com/reel/DeR_zLSjdrx/"
   },
   {
    "x": 0.7,
    "views": 3777,
    "date": "15 Sep 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "Two people can look at the exact same data and walk away with completely different conclusions.",
    "url": "https://www.instagram.com/reel/DdUhTvYiBmV/"
   },
   {
    "x": 0.7,
    "views": 5138,
    "date": "29 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "When part of your business starts to frustrate you, don’t ignore it.",
    "url": "https://www.instagram.com/reel/DfFmjcuDDh2/"
   },
   {
    "x": 0.7,
    "views": 3714,
    "date": "15 Sep 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "You get to choose whether change is a slow fade or an instant switch.",
    "url": "https://www.instagram.com/reel/DdUTh4nEg40/"
   },
   {
    "x": 0.7,
    "views": 3810,
    "date": "28 Sep 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "What drives you isn't fixed.",
    "url": "https://www.instagram.com/reel/Dd1rDBuDzKD/"
   },
   {
    "x": 0.6,
    "views": 4197,
    "date": "1 Oct 26",
    "topic": "Scaling through discomfort",
    "fmt": "Principle",
    "line": "Businesses don't shrink by accident.",
    "url": "https://www.instagram.com/reel/Dd9gP1ZAWMb/"
   },
   {
    "x": 0.6,
    "views": 5779,
    "date": "18 Nov 26",
    "topic": "Honesty with numbers",
    "fmt": "Story",
    "line": "A big revenue goal feels impossible until you break it into math.",
    "url": "https://www.instagram.com/reel/Df5NUvYBxBR/"
   },
   {
    "x": 0.6,
    "views": 6107,
    "date": "8 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "When I ask someone why they've never run paid ads, the answer is almost always some version of I don't know.",
    "url": "https://www.instagram.com/reel/DdCR_kIgfox/"
   },
   {
    "x": 0.6,
    "views": 6280,
    "date": "21 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "A lot of businesses stay small for years because they keep spreading cash and effort across low-probability bets they ne...",
    "url": "https://www.instagram.com/reel/DexN4UFiQZI/"
   },
   {
    "x": 0.6,
    "views": 3694,
    "date": "28 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Not every decision deserves the same amount of deliberation.",
    "url": "https://www.instagram.com/reel/Dd1x29QiMSF/"
   },
   {
    "x": 0.6,
    "views": 3397,
    "date": "9 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "I think of building wealth like climbing a mountain.",
    "url": "https://www.instagram.com/reel/DgvR-YtOyWl/"
   },
   {
    "x": 0.6,
    "views": 5740,
    "date": "28 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "People always ask me what one thing they can do to hit $1M a month.",
    "url": "https://www.instagram.com/reel/DfCtUXtiqKq/"
   },
   {
    "x": 0.6,
    "views": 3544,
    "date": "29 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "A lot of people waste too much time trying to make reversible decisions feel risk free.",
    "url": "https://www.instagram.com/reel/Dd4WsdQCgv4/"
   },
   {
    "x": 0.6,
    "views": 4121,
    "date": "5 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Story",
    "line": "A founder told me he spends his week giving half effort to 40 different things.",
    "url": "https://www.instagram.com/reel/DeH6W5-jXgd/"
   },
   {
    "x": 0.6,
    "views": 3960,
    "date": "6 Oct 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "There are two kinds of progress: progress in words and progress in reality.",
    "url": "https://www.instagram.com/reel/DeKYQ1ejzDf/"
   },
   {
    "x": 0.6,
    "views": 5586,
    "date": "23 Oct 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "When your motives die, your reasons have to change.",
    "url": "https://www.instagram.com/reel/De2C3yRDYcG/"
   },
   {
    "x": 0.6,
    "views": 3615,
    "date": "8 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "One of the best decision making questions in business is simple: what can I amplify right now?",
    "url": "https://www.instagram.com/reel/DePavZACG9M/"
   },
   {
    "x": 0.6,
    "views": 5611,
    "date": "26 Oct 26",
    "topic": "Not overreacting to results",
    "fmt": "Principle",
    "line": "When something that was working suddenly stops, most people panic and try something completely new.",
    "url": "https://www.instagram.com/reel/De9qn5IAQig/"
   },
   {
    "x": 0.5,
    "views": 5748,
    "date": "25 Aug 26",
    "topic": "Speed and execution",
    "fmt": "Story",
    "line": "Watch how people react when something goes wrong and you'll learn everything about where they are.",
    "url": "https://www.instagram.com/reel/DceO55Xj60C/"
   },
   {
    "x": 0.5,
    "views": 4663,
    "date": "9 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Business feels overwhelming because you're treating fifty separate problems as fifty separate problems.",
    "url": "https://www.instagram.com/reel/DdEv6VNDZrG/"
   },
   {
    "x": 0.5,
    "views": 4735,
    "date": "17 Nov 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "People running businesses above $1M a month almost never sit on a problem.",
    "url": "https://www.instagram.com/reel/Df2hnAyuzyW/"
   },
   {
    "x": 0.5,
    "views": 3232,
    "date": "21 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Side projects feel productive, but most of them end up contributing maybe 10% of your total business while pulling your ...",
    "url": "https://www.instagram.com/reel/Ddj3M82DeUD/"
   },
   {
    "x": 0.5,
    "views": 3789,
    "date": "10 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "There is a difference between doing work and doing work that matters.",
    "url": "https://www.instagram.com/reel/DdHUspmAeri/"
   },
   {
    "x": 0.4,
    "views": 4711,
    "date": "28 Aug 26",
    "topic": "Why scale now",
    "fmt": "Principle",
    "line": "No athlete signs their first contract thinking the money will ever stop.",
    "url": "https://www.instagram.com/reel/DclvifFDEr7/"
   },
   {
    "x": 0.4,
    "views": 3810,
    "date": "7 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "That thing you keep circling back to at night is not anxiety being useless.",
    "url": "https://www.instagram.com/reel/DdAIrSiD1MQ/"
   },
   {
    "x": 0.4,
    "views": 3926,
    "date": "26 Oct 26",
    "topic": "Not overreacting to results",
    "fmt": "Principle",
    "line": "Past tests can feel like defining moments.",
    "url": "https://www.instagram.com/reel/De9xR9BCMf5/"
   },
   {
    "x": 0.2,
    "views": 1793,
    "date": "23 Nov 26",
    "topic": "Honesty with numbers",
    "fmt": "Story",
    "line": "You can’t reach your goals if you don’t know exactly where you stand today.",
    "url": "https://www.instagram.com/reel/DgGFN-jBXzL/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "24 Nov 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "Two people can get access to the exact same resource and end up in completely different places.",
    "url": "https://www.instagram.com/reel/DgIVcR8RUh3/"
   }
  ]
 },
 {
  "title": "Funnels",
  "bar": [
   "Funnels",
   99,
   13,
   "0.91"
  ],
  "posts": [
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
   },
   {
    "x": 2.4,
    "views": 12320,
    "date": "19 Aug 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Five things every high performing webinar does that most people skip.",
    "url": "https://www.instagram.com/reel/DcOdi-Un5F8/"
   },
   {
    "x": 2.4,
    "views": 21255,
    "date": "19 Nov 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "If prospects are finding negative reviews about you before a sales call, don’t hope they skip them.",
    "url": "https://www.instagram.com/reel/Df7rRuDi8JO/"
   },
   {
    "x": 2.3,
    "views": 19775,
    "date": "16 Nov 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "Making people opt in before they can see your offer could be pushing your best buyers away.",
    "url": "https://www.instagram.com/reel/Df0DtHCgXZ5/"
   },
   {
    "x": 2.2,
    "views": 12128,
    "date": "24 Sep 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "Nobody is watching your VSL start to finish.",
    "url": "https://www.instagram.com/reel/DdrJxWqDhsO/"
   },
   {
    "x": 2.2,
    "views": 12853,
    "date": "23 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Story",
    "line": "One of our clients runs a cold paid ads call funnel on a 22,000 dollar offer and holds a show rate above 75% with a clos...",
    "url": "https://www.instagram.com/reel/DdolfaqjGHk/"
   },
   {
    "x": 2.0,
    "views": 9169,
    "date": "20 Jul 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "Reminder emails don't build desire.",
    "url": "https://www.instagram.com/reel/DbBX9S_DlD0/"
   },
   {
    "x": 1.9,
    "views": 10816,
    "date": "28 Sep 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "Three sections is all a landing page needs.",
    "url": "https://www.instagram.com/reel/Dd1kLB8jYtw/"
   },
   {
    "x": 1.9,
    "views": 11218,
    "date": "22 Sep 26",
    "topic": "Choosing the funnel",
    "fmt": "Principle",
    "line": "Before you commit to a VSL funnel, make sure your sales team can actually run education calls.",
    "url": "https://www.instagram.com/reel/DdmHitFjf9L/"
   },
   {
    "x": 1.8,
    "views": 6804,
    "date": "30 Nov 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "A lead who watches more of your VSL shows up to the sales call far more educated than one who doesn’t.",
    "url": "https://www.instagram.com/reel/DgXyY25ilUV/"
   },
   {
    "x": 1.8,
    "views": 11566,
    "date": "2 Oct 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "When someone sends me a pile of account data and asks me to fix their ads, my first question is whether the ads are even...",
    "url": "https://www.instagram.com/reel/Dd_wycBiNRd/"
   },
   {
    "x": 1.6,
    "views": 9423,
    "date": "9 Dec 26",
    "topic": "Opt ins and applications",
    "fmt": "Story",
    "line": "If your ideal customer is already wealthy, how do you create more revenue from them?",
    "url": "https://www.instagram.com/reel/DgvLKAVvsVd/"
   },
   {
    "x": 1.6,
    "views": 8480,
    "date": "15 Jul 26",
    "topic": "Cold traffic webinars",
    "fmt": "Story",
    "line": "$100k in ad spend.",
    "url": "https://www.instagram.com/reel/Da0VrWMjOTj/"
   },
   {
    "x": 1.5,
    "views": 5613,
    "date": "7 Aug 26",
    "topic": "Email, CRM and nurture",
    "fmt": "Principle",
    "line": "Most businesses are sitting on money in their CRM and treating it like a storage folder.",
    "url": "https://www.instagram.com/reel/Dbvj_inCn_6/"
   },
   {
    "x": 1.5,
    "views": 5625,
    "date": "27 Nov 26",
    "topic": "Choosing the funnel",
    "fmt": "Principle",
    "line": "Which funnel you should run depends entirely on your sales team.",
    "url": "https://www.instagram.com/reel/DgQYZcwBvUH/"
   },
   {
    "x": 1.4,
    "views": 10368,
    "date": "16 Dec 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "Most founders running a call funnel can't say whether their numbers are good, only whether the month felt good.",
    "url": "https://www.instagram.com/reel/DhA-wt0JAxM/"
   },
   {
    "x": 1.4,
    "views": 11473,
    "date": "8 Jul 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "That opt-in page sitting in front of your VSL is quietly destroying your cost per call and you've never even questioned ...",
    "url": "https://www.instagram.com/reel/DaieZOlkvjF/"
   },
   {
    "x": 1.4,
    "views": 8947,
    "date": "11 Sep 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "Running webinars week after week with nothing to show for it usually means nobody has mapped the funnel statistically.",
    "url": "https://www.instagram.com/reel/DdKBfvREwaM/"
   },
   {
    "x": 1.3,
    "views": 12220,
    "date": "8 Sep 26",
    "topic": "Email, CRM and nurture",
    "fmt": "Story",
    "line": "The email that got tens of thousands of replies took me under a minute to write.",
    "url": "https://www.instagram.com/reel/DdB9ZrxAYGa/"
   },
   {
    "x": 1.3,
    "views": 8380,
    "date": "11 Dec 26",
    "topic": "Email, CRM and nurture",
    "fmt": "Principle",
    "line": "Email marketing isn't dead for high ticket businesses.",
    "url": "https://www.instagram.com/reel/Dg0HBTQFwyc/"
   },
   {
    "x": 1.2,
    "views": 9588,
    "date": "8 Jul 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "Over 70% of people are lying on your application and you're making business decisions based on their answers.",
    "url": "https://www.instagram.com/reel/DaiUH-QmluT/"
   },
   {
    "x": 1.2,
    "views": 6901,
    "date": "16 Sep 26",
    "topic": "Choosing the funnel",
    "fmt": "Principle",
    "line": "Your call funnel converts like crazy on organic, so running it on paid ads feels like the obvious next move.",
    "url": "https://www.instagram.com/reel/DdWj4I_jVyG/"
   },
   {
    "x": 1.2,
    "views": 8475,
    "date": "10 Jul 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "A good VSL holds attention, builds intent, and pre-qualifies your leads before they ever talk to your team.",
    "url": "https://www.instagram.com/reel/DandsuJDVmc/"
   },
   {
    "x": 1.2,
    "views": 9476,
    "date": "20 Aug 26",
    "topic": "Cold traffic webinars",
    "fmt": "Principle",
    "line": "If most of your revenue today comes from organic, your sales team has never learned to work a cold lead.",
    "url": "https://www.instagram.com/reel/DcRTcFOCqEo/"
   },
   {
    "x": 1.2,
    "views": 6679,
    "date": "9 Dec 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "In my experience, case studies stay useful for about a year.",
    "url": "https://www.instagram.com/reel/DgvEOq3pun5/"
   },
   {
    "x": 1.2,
    "views": 9323,
    "date": "11 Dec 26",
    "topic": "Cold traffic webinars",
    "fmt": "Principle",
    "line": "A well-run webinar on cold traffic should bring in around a 3 to 5x return on ad spend at scale.",
    "url": "https://www.instagram.com/reel/Dg0bi4RIfyz/"
   },
   {
    "x": 1.1,
    "views": 7153,
    "date": "5 Oct 26",
    "topic": "Front end and lead quality",
    "fmt": "Principle",
    "line": "Frustrated that unqualified people keep showing up in your funnel?",
    "url": "https://www.instagram.com/reel/DeHlyNvitcT/"
   },
   {
    "x": 1.1,
    "views": 6381,
    "date": "15 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Story",
    "line": "We added one video at the top of the process and the show rate went up 19%, the sales cycle collapsed by four days, and ...",
    "url": "https://www.instagram.com/reel/DdUac0_E1fO/"
   },
   {
    "x": 1.1,
    "views": 5973,
    "date": "24 Sep 26",
    "topic": "Front end and lead quality",
    "fmt": "Principle",
    "line": "Before someone converts, they're in scanner mode.",
    "url": "https://www.instagram.com/reel/DdrX0I7nJpZ/"
   },
   {
    "x": 1.1,
    "views": 4495,
    "date": "24 Jul 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "Your reminder sequence is beautifully written about things your prospect doesn't care about even slightly.",
    "url": "https://www.instagram.com/reel/DbLq_iSD-jo/"
   },
   {
    "x": 1.1,
    "views": 10627,
    "date": "7 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "Your sales cycle does not start on the call.",
    "url": "https://www.instagram.com/reel/Dc_YsomjUFI/"
   },
   {
    "x": 1.1,
    "views": 13076,
    "date": "19 Oct 26",
    "topic": "Cold traffic webinars",
    "fmt": "Principle",
    "line": "Most of the owners who recently crossed $1M a month are running two to three live webinars a week.",
    "url": "https://www.instagram.com/reel/Der2of2jaup/"
   },
   {
    "x": 1.1,
    "views": 9817,
    "date": "26 Oct 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "Nobody watches your VSL the way you want them to.",
    "url": "https://www.instagram.com/reel/De94Jlhl8HO/"
   },
   {
    "x": 1.0,
    "views": 4385,
    "date": "30 Nov 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "Before you overhaul your business to break a plateau, figure out which of three bottlenecks you’re facing.",
    "url": "https://www.instagram.com/reel/DgX_8wSBOMd/"
   },
   {
    "x": 1.0,
    "views": 4258,
    "date": "30 Nov 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "For most businesses, a two to three minute VSL is the sweet spot.",
    "url": "https://www.instagram.com/reel/DgYG16-zLTg/"
   },
   {
    "x": 1.0,
    "views": 7402,
    "date": "9 Jul 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "You copied your application questions from someone else's funnel and never asked why those questions were there.",
    "url": "https://www.instagram.com/reel/DalDRIpDE5r/"
   },
   {
    "x": 1.0,
    "views": 6486,
    "date": "21 Sep 26",
    "topic": "Email, CRM and nurture",
    "fmt": "Principle",
    "line": "After someone opts in, books a call, or buys your low ticket offer, you have five places to talk to them: the confirmati...",
    "url": "https://www.instagram.com/reel/Ddjbz_JD3g2/"
   },
   {
    "x": 1.0,
    "views": 5860,
    "date": "13 Oct 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "Getting someone to book a call is only half the battle.",
    "url": "https://www.instagram.com/reel/DecgpfVDAe7/"
   },
   {
    "x": 1.0,
    "views": 6738,
    "date": "14 Dec 26",
    "topic": "Choosing the funnel",
    "fmt": "Story",
    "line": "This year, more of the million dollar a month trophies I handed out went to founders running live webinars than any othe...",
    "url": "https://www.instagram.com/reel/Dg8DgaPIeGQ/"
   },
   {
    "x": 0.9,
    "views": 8189,
    "date": "2 Sep 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "Spending more on ads doesn't fix a contracted funnel.",
    "url": "https://www.instagram.com/reel/DcygrFoAdU3/"
   },
   {
    "x": 0.9,
    "views": 5845,
    "date": "8 Oct 26",
    "topic": "Front end and lead quality",
    "fmt": "Story",
    "line": "A JeremyAi user asked me how to make sure only the right people come through his funnel.",
    "url": "https://www.instagram.com/reel/DePNKX4gD75/"
   },
   {
    "x": 0.9,
    "views": 7433,
    "date": "20 Nov 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "If your sales process ignores the negative reviews about you, buyers will find them on their own, and that’s worse.",
    "url": "https://www.instagram.com/reel/Df-dtvuBbZe/"
   },
   {
    "x": 0.9,
    "views": 5425,
    "date": "15 Sep 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "You do not get to control what's written about you online.",
    "url": "https://www.instagram.com/reel/DdUM04JjeOG/"
   },
   {
    "x": 0.9,
    "views": 5669,
    "date": "1 Oct 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "A weak landing page conversion rate doesn't automatically mean the page is the problem.",
    "url": "https://www.instagram.com/reel/Dd9Sjb9DM_1/"
   },
   {
    "x": 0.9,
    "views": 6848,
    "date": "21 Aug 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "Performance tanks and everyone goes straight to the ads.",
    "url": "https://www.instagram.com/reel/DcT00zjgR8b/"
   },
   {
    "x": 0.9,
    "views": 4148,
    "date": "1 Dec 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "How long your VSL should be comes down to value density, meaning how much you deliver per word spoken.",
    "url": "https://www.instagram.com/reel/Dgark1dhmMr/"
   },
   {
    "x": 0.9,
    "views": 6426,
    "date": "10 Jul 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "Too soon and your lead shows up cold with zero education.",
    "url": "https://www.instagram.com/reel/Dann-_DDzVx/"
   },
   {
    "x": 0.9,
    "views": 5520,
    "date": "14 Sep 26",
    "topic": "Email, CRM and nurture",
    "fmt": "Principle",
    "line": "You did a good job selling them on booking.",
    "url": "https://www.instagram.com/reel/DdRaNV6gHIn/"
   },
   {
    "x": 0.9,
    "views": 7967,
    "date": "3 Sep 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "Three attributes to convert with your VSL's.",
    "url": "https://www.instagram.com/reel/Dc1IWyhgtDr/"
   },
   {
    "x": 0.9,
    "views": 3611,
    "date": "24 Jul 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "One word in your booking flow is quietly telling people the call will feel like a chore.",
    "url": "https://www.instagram.com/reel/DbLg3EIESUU/"
   },
   {
    "x": 0.8,
    "views": 6918,
    "date": "2 Nov 26",
    "topic": "Choosing the funnel",
    "fmt": "Principle",
    "line": "You might think you get to choose your funnel: webinar, call funnel, or low ticket.",
    "url": "https://www.instagram.com/reel/DfQOUVEDHcq/"
   },
   {
    "x": 0.8,
    "views": 8045,
    "date": "4 Sep 26",
    "topic": "Email, CRM and nurture",
    "fmt": "Principle",
    "line": "Paid traffic does not let you be patient.",
    "url": "https://www.instagram.com/reel/Dc4JTaACNZP/"
   },
   {
    "x": 0.8,
    "views": 10111,
    "date": "19 Oct 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "The lower the friction in your funnel, the lower the intent of the leads it brings in.",
    "url": "https://www.instagram.com/reel/DervvMXgW4f/"
   },
   {
    "x": 0.8,
    "views": 7945,
    "date": "7 Sep 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "The fastest way to turn money into more money is not a new tactic.",
    "url": "https://www.instagram.com/reel/Dc_90xfDr9N/"
   },
   {
    "x": 0.8,
    "views": 4977,
    "date": "12 Oct 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "A well executed VSL does two jobs at once.",
    "url": "https://www.instagram.com/reel/DeZuMLuiYNX/"
   },
   {
    "x": 0.8,
    "views": 5939,
    "date": "13 Jul 26",
    "topic": "Cold traffic webinars",
    "fmt": "Principle",
    "line": "Warm audience webinars have a ceiling.",
    "url": "https://www.instagram.com/reel/DavMDzKjQCp/"
   },
   {
    "x": 0.8,
    "views": 4112,
    "date": "17 Jul 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "One word change in how you promote your webinar can shift your opt-in rate, your show rate, and the energy of everyone w...",
    "url": "https://www.instagram.com/reel/Da5fUlYjREC/"
   },
   {
    "x": 0.8,
    "views": 5955,
    "date": "17 Dec 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "The funnel I'd bet on for the most profit next year is an AI lead magnet.",
    "url": "https://www.instagram.com/reel/DhDq4scBPhC/"
   },
   {
    "x": 0.8,
    "views": 4576,
    "date": "16 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "If you're pulling your webinar show rate straight from Zoom's analytics, there's a good chance the number is making you ...",
    "url": "https://www.instagram.com/reel/DdW_QlSkeXx/"
   },
   {
    "x": 0.8,
    "views": 5459,
    "date": "13 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "You're ending your webinar too early because it feels awkward to keep selling.",
    "url": "https://www.instagram.com/reel/DavWY6skzfS/"
   },
   {
    "x": 0.8,
    "views": 2926,
    "date": "10 Aug 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "Thirty days to more profitable ads starts with a bottleneck analysis, not a new creative.",
    "url": "https://www.instagram.com/reel/Db3gWiPlbRW/"
   },
   {
    "x": 0.8,
    "views": 3410,
    "date": "22 Jul 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "If you're saving all the \"uncomfortable\" details for the sales call, don't be surprised when nobody shows up to your sal...",
    "url": "https://www.instagram.com/reel/DbGhhOfm0xJ/"
   },
   {
    "x": 0.7,
    "views": 3883,
    "date": "16 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Before you tear your webinar apart, check two numbers: how many stayed until the pitch, and how many converted after it.",
    "url": "https://www.instagram.com/reel/Da26eqdke9H/"
   },
   {
    "x": 0.7,
    "views": 6429,
    "date": "18 Nov 26",
    "topic": "Choosing the funnel",
    "fmt": "Principle",
    "line": "If your business runs only on organic content, paid ads won’t work the way you expect.",
    "url": "https://www.instagram.com/reel/Df5UG4pz8pW/"
   },
   {
    "x": 0.7,
    "views": 5872,
    "date": "28 Aug 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "Opt in pages quietly destroy conversion when your buyer has money.",
    "url": "https://www.instagram.com/reel/DcmEJGTiPZH/"
   },
   {
    "x": 0.7,
    "views": 2902,
    "date": "23 Jul 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "The emails you send before the webinar decide whether anyone bothers to attend it.",
    "url": "https://www.instagram.com/reel/DbI8Ck6EaKI/"
   },
   {
    "x": 0.7,
    "views": 4113,
    "date": "22 Sep 26",
    "topic": "Email, CRM and nurture",
    "fmt": "Principle",
    "line": "Get your messaging right on the confirmation page first, then carry it everywhere else.",
    "url": "https://www.instagram.com/reel/DdmAle9AQfO/"
   },
   {
    "x": 0.7,
    "views": 6595,
    "date": "27 Oct 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "A good opt-in rate is somewhere between 20% and 50%.",
    "url": "https://www.instagram.com/reel/DfAWCj5DfFw/"
   },
   {
    "x": 0.7,
    "views": 6059,
    "date": "20 Nov 26",
    "topic": "Choosing the funnel",
    "fmt": "Principle",
    "line": "If your paid ads keep failing while organic brings in a steady stream of buyers, the funnel probably isn’t what’s been w...",
    "url": "https://www.instagram.com/reel/Df-JKYct3UP/"
   },
   {
    "x": 0.7,
    "views": 5847,
    "date": "10 Nov 26",
    "topic": "Choosing the funnel",
    "fmt": "Principle",
    "line": "Most high ticket businesses lose months switching between funnel types because they're chasing what's popular.",
    "url": "https://www.instagram.com/reel/DfkZ2bZADXM/"
   },
   {
    "x": 0.7,
    "views": 4454,
    "date": "14 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "You're losing sales on your webinar not because your offer is bad, but because the shift from value to pitch feels force...",
    "url": "https://www.instagram.com/reel/Daxw6V7jNJc/"
   },
   {
    "x": 0.6,
    "views": 6626,
    "date": "22 Oct 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "Buyers don’t want to spend much energy figuring out whether you’re the right fit.",
    "url": "https://www.instagram.com/reel/DezyvOeFKXE/"
   },
   {
    "x": 0.6,
    "views": 3965,
    "date": "21 Sep 26",
    "topic": "Front end and lead quality",
    "fmt": "Principle",
    "line": "Trying to make people watch, read, and absorb everything before they convert is where a lot of funnels go wrong.",
    "url": "https://www.instagram.com/reel/DdjwTuEAUkE/"
   },
   {
    "x": 0.6,
    "views": 3377,
    "date": "25 Nov 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "Before you put more money into your funnel, find the step that’s actually choking it.",
    "url": "https://www.instagram.com/reel/DgLVtDszdSV/"
   },
   {
    "x": 0.6,
    "views": 4882,
    "date": "4 Nov 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "When someone opts into your virtual event, they aren’t sold yet.",
    "url": "https://www.instagram.com/reel/DfVRFmfifW9/"
   },
   {
    "x": 0.6,
    "views": 3471,
    "date": "25 Nov 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Every webinar comes down to one decision: do you want a higher volume of people, or a smaller group that’s far more qual...",
    "url": "https://www.instagram.com/reel/DgLO74iCgYG/"
   },
   {
    "x": 0.6,
    "views": 4883,
    "date": "16 Nov 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "If your webinar cost per lead jumps around from one event to the next, you might be judging it the wrong way.",
    "url": "https://www.instagram.com/reel/Dfz2ASUj6QD/"
   },
   {
    "x": 0.6,
    "views": 2947,
    "date": "15 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Your webinar can have perfect stats all the way through and still fail if you pitch once and walk away.",
    "url": "https://www.instagram.com/reel/Da0f7b7Ddl4/"
   },
   {
    "x": 0.5,
    "views": 2684,
    "date": "16 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "There's a whole step between \"can I share something with you\" and the offer stack that most presenters completely skip.",
    "url": "https://www.instagram.com/reel/Da3Eyx_Cflz/"
   },
   {
    "x": 0.5,
    "views": 5018,
    "date": "27 Oct 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "I use a concept called the data hierarchy.",
    "url": "https://www.instagram.com/reel/DfAqqcJlnhv/"
   },
   {
    "x": 0.5,
    "views": 3418,
    "date": "7 Oct 26",
    "topic": "Front end and lead quality",
    "fmt": "Principle",
    "line": "Before someone opts in, they're in scanner mode.",
    "url": "https://www.instagram.com/reel/DeM9BUKAToE/"
   },
   {
    "x": 0.5,
    "views": 3922,
    "date": "9 Jul 26",
    "topic": "Call funnel and VSL",
    "fmt": "Principle",
    "line": "Regular people need to feel protected before they hand over money.",
    "url": "https://www.instagram.com/reel/Dak48XfjBpk/"
   },
   {
    "x": 0.5,
    "views": 3950,
    "date": "10 Sep 26",
    "topic": "Reputation and proof",
    "fmt": "Story",
    "line": "One guy sat at a 40% show rate because an old business partner of his had been hit by the SEC and that name came up when...",
    "url": "https://www.instagram.com/reel/DdHHCktCEIK/"
   },
   {
    "x": 0.5,
    "views": 2373,
    "date": "17 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Most people close once and either stop or just say the same thing louder.",
    "url": "https://www.instagram.com/reel/Da5pnI1EYGr/"
   },
   {
    "x": 0.5,
    "views": 2810,
    "date": "14 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Your audience wants to buy but their brain is screaming every reason not to.",
    "url": "https://www.instagram.com/reel/Dax7NCFEasW/"
   },
   {
    "x": 0.5,
    "views": 4844,
    "date": "27 Aug 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "The gap between a 15% booking rate and a 30% one usually isn't the content.",
    "url": "https://www.instagram.com/reel/DcjfSPdjbJ-/"
   },
   {
    "x": 0.4,
    "views": 3543,
    "date": "30 Jun 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "You're staring at your ad dashboard when the bottleneck is somewhere you're not even looking.",
    "url": "https://www.instagram.com/reel/DaOCV8uDzcq/"
   },
   {
    "x": 0.4,
    "views": 3925,
    "date": "9 Sep 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "People book, then they go look you up.",
    "url": "https://www.instagram.com/reel/DdEiSn3CA2Y/"
   },
   {
    "x": 0.4,
    "views": 3493,
    "date": "7 Jul 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "You're losing qualified leads between the application and the scheduler and you don't even know it's happening.",
    "url": "https://www.instagram.com/reel/Daf5lt-DWlp/"
   },
   {
    "x": 0.4,
    "views": 3448,
    "date": "19 Nov 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "If your webinar show rate is low, look for the biggest threat before you tweak anything small.",
    "url": "https://www.instagram.com/reel/Df7kUhsBfbz/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "20 Nov 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "Most people assume that someone who books a call is already sold on showing up.",
    "url": "https://www.instagram.com/reel/Df-QBp9oRRw/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "26 Nov 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "When people don’t show up to their call, one of the first things I check is what they found when they searched you onlin...",
    "url": "https://www.instagram.com/reel/DgNsvYxBnBl/"
   }
  ]
 },
 {
  "title": "Paid ads and creative",
  "bar": [
   "Paid ads and creative",
   65,
   11,
   "0.83"
  ],
  "posts": [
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
   },
   {
    "x": 1.6,
    "views": 11633,
    "date": "20 Aug 26",
    "topic": "Creative testing and formats",
    "fmt": "Principle",
    "line": "Not every creative format can absorb serious spend, and that's the only ranking that matters once you're scaling.",
    "url": "https://www.instagram.com/reel/DcRDJ0eEk_p/"
   },
   {
    "x": 1.5,
    "views": 9305,
    "date": "2 Oct 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "Spending more per day isn't just about buying more results.",
    "url": "https://www.instagram.com/reel/DeAS04OiGCc/"
   },
   {
    "x": 1.5,
    "views": 9236,
    "date": "2 Oct 26",
    "topic": "Ad account structure and bidding",
    "fmt": "Principle",
    "line": "A lot of people assume cost caps hold back scale.",
    "url": "https://www.instagram.com/reel/Dd_-NKADk3X/"
   },
   {
    "x": 1.4,
    "views": 10957,
    "date": "28 Aug 26",
    "topic": "Paid vs organic",
    "fmt": "Principle",
    "line": "Founders tell me ads feel risky and organic feels safe.",
    "url": "https://www.instagram.com/reel/DcmK7AWjdeT/"
   },
   {
    "x": 1.2,
    "views": 7748,
    "date": "18 Sep 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "Turning your ads off while you fix fulfillment feels responsible, but every time you do it you strip away your own lever...",
    "url": "https://www.instagram.com/reel/Ddb7E95gaAo/"
   },
   {
    "x": 1.2,
    "views": 11293,
    "date": "28 Oct 26",
    "topic": "Ad account structure and bidding",
    "fmt": "Principle",
    "line": "Stop pulling your winning ads out and moving them into a separate “winners” ad set.",
    "url": "https://www.instagram.com/reel/DfC6mP5FHJS/"
   },
   {
    "x": 1.2,
    "views": 4139,
    "date": "3 Aug 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "Yes, Facebook is listening through your microphone, and for a business that's not a threat, it's an opening.",
    "url": "https://www.instagram.com/reel/DblRIZTk0sB/"
   },
   {
    "x": 1.2,
    "views": 4194,
    "date": "12 Aug 26",
    "topic": "Scaling trough",
    "fmt": "Principle",
    "line": "Holding your spend down to protect a pretty ROAS is costing you the entire upside.",
    "url": "https://www.instagram.com/reel/Db8dRTnj7jd/"
   },
   {
    "x": 1.1,
    "views": 7053,
    "date": "9 Oct 26",
    "topic": "Meta platform knowledge",
    "fmt": "Principle",
    "line": "“What should my cost per result be?” is one of the most common questions I get, and most people asking have no idea what...",
    "url": "https://www.instagram.com/reel/DeR5AoxAhl2/"
   },
   {
    "x": 1.1,
    "views": 8871,
    "date": "2 Jul 26",
    "topic": "Creative testing and formats",
    "fmt": "Principle",
    "line": "Meta literally mapped the brain to figure out which ads trigger action.",
    "url": "https://www.instagram.com/reel/DaS-Q7THHSc/"
   },
   {
    "x": 1.1,
    "views": 4281,
    "date": "13 Aug 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "Your ads aren't underperforming because the pixel is cold.",
    "url": "https://www.instagram.com/reel/Db_AvhBDF9b/"
   },
   {
    "x": 1.1,
    "views": 6430,
    "date": "21 Sep 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "Most people scaling ads don't have an actual plan.",
    "url": "https://www.instagram.com/reel/Ddj-EyUndv0/"
   },
   {
    "x": 1.1,
    "views": 3736,
    "date": "6 Aug 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "You do not need a new channel.",
    "url": "https://www.instagram.com/reel/Dbs_LlJDHCX/"
   },
   {
    "x": 1.1,
    "views": 8269,
    "date": "1 Jul 26",
    "topic": "Ad account structure and bidding",
    "fmt": "Principle",
    "line": "You're running a retargeting campaign that's doing the exact same thing your cold broad campaigns already do.",
    "url": "https://www.instagram.com/reel/DaQZZUhjQru/"
   },
   {
    "x": 1.0,
    "views": 8186,
    "date": "10 Sep 26",
    "topic": "Creative testing and formats",
    "fmt": "Principle",
    "line": "People get discouraged after launching ten creatives that flop.",
    "url": "https://www.instagram.com/reel/DdHN84EDen6/"
   },
   {
    "x": 1.0,
    "views": 9755,
    "date": "27 Oct 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "You take seriously whatever you spend serious money on.",
    "url": "https://www.instagram.com/reel/DfAjzUXESgf/"
   },
   {
    "x": 1.0,
    "views": 7868,
    "date": "28 Oct 26",
    "topic": "Ad fatigue and hooks",
    "fmt": "Principle",
    "line": "Ad fatigue cycles last much longer than they used to.",
    "url": "https://www.instagram.com/reel/DfDPeB5CDdW/"
   },
   {
    "x": 1.0,
    "views": 7525,
    "date": "15 Oct 26",
    "topic": "Ad fatigue and hooks",
    "fmt": "Principle",
    "line": "It’s hard to let go of ads that have been carrying your business.",
    "url": "https://www.instagram.com/reel/DehxKvgD5lB/"
   },
   {
    "x": 1.0,
    "views": 5871,
    "date": "10 Dec 26",
    "topic": "Creative testing and formats",
    "fmt": "Story",
    "line": "Should personal brands use AI in their ad creatives?",
    "url": "https://www.instagram.com/reel/DgxikZRyskE/"
   },
   {
    "x": 0.9,
    "views": 7053,
    "date": "15 Oct 26",
    "topic": "Ad fatigue and hooks",
    "fmt": "Principle",
    "line": "Ad fatigue shows up in two ways, and most advertisers only watch for one of them.",
    "url": "https://www.instagram.com/reel/Dehja9hD8tg/"
   },
   {
    "x": 0.9,
    "views": 8923,
    "date": "4 Sep 26",
    "topic": "Creative testing and formats",
    "fmt": "Principle",
    "line": "If your cost to reach people keeps climbing, the fix usually is not more spend or tighter targeting.",
    "url": "https://www.instagram.com/reel/Dc3qO5AgKkW/"
   },
   {
    "x": 0.9,
    "views": 7359,
    "date": "9 Sep 26",
    "topic": "Ad account structure and bidding",
    "fmt": "Principle",
    "line": "Good week, bad week, no idea why.",
    "url": "https://www.instagram.com/reel/DdEpB_co8tM/"
   },
   {
    "x": 0.9,
    "views": 5368,
    "date": "15 Sep 26",
    "topic": "Creative testing and formats",
    "fmt": "Principle",
    "line": "Everybody picks the creative format they're most comfortable making, which is fine to start.",
    "url": "https://www.instagram.com/reel/DdT_I3RCQkX/"
   },
   {
    "x": 0.9,
    "views": 6411,
    "date": "31 Aug 26",
    "topic": "Paid vs organic",
    "fmt": "Story",
    "line": "Referrals feel like the safest way to grow until you notice you can't turn anything down.",
    "url": "https://www.instagram.com/reel/Dctyf-uDSZ2/"
   },
   {
    "x": 0.8,
    "views": 4205,
    "date": "2 Dec 26",
    "topic": "Ad fatigue and hooks",
    "fmt": "Principle",
    "line": "When I help a founder find their lead ad angle, I start by sorting ideas into majority hooks, minority hooks, and domina...",
    "url": "https://www.instagram.com/reel/DgdQXsGRkoG/"
   },
   {
    "x": 0.8,
    "views": 4844,
    "date": "30 Sep 26",
    "topic": "Ad account structure and bidding",
    "fmt": "Principle",
    "line": "Automated bidding gives the platform zero reason to protect your costs.",
    "url": "https://www.instagram.com/reel/Dd6tukdD7Wm/"
   },
   {
    "x": 0.8,
    "views": 7386,
    "date": "20 Nov 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Story",
    "line": "A higher cost per lead can be a good sign.",
    "url": "https://www.instagram.com/reel/Df-CRzpManT/"
   },
   {
    "x": 0.8,
    "views": 7935,
    "date": "20 Oct 26",
    "topic": "Ad account structure and bidding",
    "fmt": "Principle",
    "line": "How many ad sets you launch a campaign with matters more than most people think.",
    "url": "https://www.instagram.com/reel/DeuiRI1iF4r/"
   },
   {
    "x": 0.8,
    "views": 4522,
    "date": "29 Sep 26",
    "topic": "Meta platform knowledge",
    "fmt": "Principle",
    "line": "Picture a dartboard.",
    "url": "https://www.instagram.com/reel/Dd4CH6yCDIM/"
   },
   {
    "x": 0.8,
    "views": 6174,
    "date": "4 Nov 26",
    "topic": "Scaling trough",
    "fmt": "Principle",
    "line": "Most people fail at paid ads before they really start.",
    "url": "https://www.instagram.com/reel/DfVX3eciPMG/"
   },
   {
    "x": 0.8,
    "views": 6960,
    "date": "29 Jun 26",
    "topic": "Ad fatigue and hooks",
    "fmt": "Principle",
    "line": "That winning ad you've been scaling?",
    "url": "https://www.instagram.com/reel/DaLhDGfgbwV/"
   },
   {
    "x": 0.8,
    "views": 7028,
    "date": "29 Jun 26",
    "topic": "Ad fatigue and hooks",
    "fmt": "Principle",
    "line": "Stop celebrating a winning ad.",
    "url": "https://www.instagram.com/reel/DaLPqOdEXaL/"
   },
   {
    "x": 0.7,
    "views": 4160,
    "date": "24 Sep 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "If the wrong people have been hitting your pixel lately, the algorithm will keep chasing more of them.",
    "url": "https://www.instagram.com/reel/DdrQ0iPDfqY/"
   },
   {
    "x": 0.7,
    "views": 4697,
    "date": "8 Oct 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "If your messaging used to bring in the right people and suddenly it doesn't, the message probably isn't the problem.",
    "url": "https://www.instagram.com/reel/DePT1DzgveS/"
   },
   {
    "x": 0.7,
    "views": 4529,
    "date": "9 Dec 26",
    "topic": "Meta platform knowledge",
    "fmt": "Principle",
    "line": "If you’re deciding where your next ad dollars should go, Meta is still the safest bet for most high ticket product and s...",
    "url": "https://www.instagram.com/reel/Dgu9XtXlahK/"
   },
   {
    "x": 0.7,
    "views": 7579,
    "date": "21 Oct 26",
    "topic": "Ad fatigue and hooks",
    "fmt": "Principle",
    "line": "Ad fatigue isn’t only about the same people seeing your ads too many times.",
    "url": "https://www.instagram.com/reel/DewsEnXFNnV/"
   },
   {
    "x": 0.7,
    "views": 4580,
    "date": "2 Oct 26",
    "topic": "Messaging ceiling",
    "fmt": "Principle",
    "line": "Every winning angle has a limit to how far it can scale before lead quality drops.",
    "url": "https://www.instagram.com/reel/Dd_3Ft1EgZs/"
   },
   {
    "x": 0.7,
    "views": 4471,
    "date": "8 Oct 26",
    "topic": "Messaging ceiling",
    "fmt": "Principle",
    "line": "Every creative and funnel combination has a point where spending more stops making sense.",
    "url": "https://www.instagram.com/reel/DePotG8gcOS/"
   },
   {
    "x": 0.7,
    "views": 6530,
    "date": "8 Sep 26",
    "topic": "Scaling trough",
    "fmt": "Principle",
    "line": "When you scale spend and your ROAS starts dipping, the instinct is to pull back to where it felt good.",
    "url": "https://www.instagram.com/reel/DdCfrTAgTvk/"
   },
   {
    "x": 0.7,
    "views": 6502,
    "date": "8 Sep 26",
    "topic": "Meta platform knowledge",
    "fmt": "Principle",
    "line": "If you want honest feedback on your ads, get around advertisers running offers similar to yours.",
    "url": "https://www.instagram.com/reel/DdCEQOFj7EA/"
   },
   {
    "x": 0.7,
    "views": 5876,
    "date": "17 Nov 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "If you expect your ROAS or cost per lead to stay the same while you scale, you’ll eventually be caught off guard.",
    "url": "https://www.instagram.com/reel/Df2atE0zcI5/"
   },
   {
    "x": 0.7,
    "views": 4140,
    "date": "9 Oct 26",
    "topic": "Messaging ceiling",
    "fmt": "Principle",
    "line": "When someone asks me whether they should broaden their niche, the real issue is usually something else.",
    "url": "https://www.instagram.com/reel/DeRxoElDinN/"
   },
   {
    "x": 0.6,
    "views": 3796,
    "date": "30 Sep 26",
    "topic": "Meta platform knowledge",
    "fmt": "Principle",
    "line": "When ads stop working, the easy move is to blame the platform.",
    "url": "https://www.instagram.com/reel/Dd6m5SojIyQ/"
   },
   {
    "x": 0.6,
    "views": 6779,
    "date": "28 Aug 26",
    "topic": "Ad account structure and bidding",
    "fmt": "Principle",
    "line": "Here's how to build the worst ad campaign possible.",
    "url": "https://www.instagram.com/reel/DclonVdHB6L/"
   },
   {
    "x": 0.6,
    "views": 5076,
    "date": "3 Jul 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "Every time you scale through rising costs, you're training the platform to charge you more.",
    "url": "https://www.instagram.com/reel/DaVjE3klVZV/"
   },
   {
    "x": 0.6,
    "views": 5155,
    "date": "7 Oct 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "Every new campaign starts by going after the people most likely to convert.",
    "url": "https://www.instagram.com/reel/DeMvYvRiQFi/"
   },
   {
    "x": 0.6,
    "views": 4959,
    "date": "3 Jul 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "Someone told you to never scale unless your margins are perfect.",
    "url": "https://www.instagram.com/reel/DaV0NOpj4xM/"
   },
   {
    "x": 0.6,
    "views": 4280,
    "date": "17 Dec 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Story",
    "line": "Your messaging decides who sees your ads.",
    "url": "https://www.instagram.com/reel/DhD4SkaTvrv/"
   },
   {
    "x": 0.5,
    "views": 2194,
    "date": "30 Nov 26",
    "topic": "Messaging ceiling",
    "fmt": "Principle",
    "line": "If your growth has stalled, you may have hit a messaging ceiling.",
    "url": "https://www.instagram.com/reel/DgYNvRrI8fw/"
   },
   {
    "x": 0.5,
    "views": 5550,
    "date": "26 Aug 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "One day your ads reach exactly who you want.",
    "url": "https://www.instagram.com/reel/DchM7P9CNNe/"
   },
   {
    "x": 0.5,
    "views": 3280,
    "date": "24 Nov 26",
    "topic": "Paid vs organic",
    "fmt": "Principle",
    "line": "The best time to start paid ads is before you need them.",
    "url": "https://www.instagram.com/reel/DgIqGonvPdL/"
   },
   {
    "x": 0.5,
    "views": 4442,
    "date": "4 Nov 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "Many people who want to scale assume they have to choose between spending more and keeping ROAS high.",
    "url": "https://www.instagram.com/reel/DfVKMIvjMWF/"
   },
   {
    "x": 0.5,
    "views": 4224,
    "date": "30 Jun 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "Your pixel is either your best employee or your worst enemy.",
    "url": "https://www.instagram.com/reel/DaNxMCOETAJ/"
   },
   {
    "x": 0.5,
    "views": 3188,
    "date": "15 Dec 26",
    "topic": "Messaging ceiling",
    "fmt": "Principle",
    "line": "Your ads didn't suddenly stop working.",
    "url": "https://www.instagram.com/reel/Dg-n7ECKWLM/"
   },
   {
    "x": 0.4,
    "views": 3225,
    "date": "1 Jul 26",
    "topic": "Not overreacting to results",
    "fmt": "Principle",
    "line": "The algorithm changes without warning, your results tank, and you start making panicked adjustments to something that wa...",
    "url": "https://www.instagram.com/reel/DaQqmeylORW/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "23 Nov 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "Messaging gets you in front of the right people first.",
    "url": "https://www.instagram.com/reel/DgF-WvuTYS7/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "24 Nov 26",
    "topic": "Scaling trough",
    "fmt": "Principle",
    "line": "Paid advertising rarely burns 100% of your money.",
    "url": "https://www.instagram.com/reel/DgIcYxkCFDy/"
   }
  ]
 },
 {
  "title": "Sales team and closing",
  "bar": [
   "Sales team and closing",
   32,
   0,
   "0.93"
  ],
  "posts": [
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
   },
   {
    "x": 1.1,
    "views": 9396,
    "date": "1 Sep 26",
    "topic": "Closer hiring and capacity",
    "fmt": "Principle",
    "line": "As you scale, there's a strategic reason to say out loud what your closers actually earn and how easily you fill their c...",
    "url": "https://www.instagram.com/reel/DcwCq5tDq9J/"
   },
   {
    "x": 1.1,
    "views": 9204,
    "date": "13 Nov 26",
    "topic": "Sales team management",
    "fmt": "Principle",
    "line": "The hardest problem in your business is often the one you already know about and would rather not face.",
    "url": "https://www.instagram.com/reel/DfsHoLsDdvg/"
   },
   {
    "x": 1.0,
    "views": 5070,
    "date": "2 Dec 26",
    "topic": "Sales call skills",
    "fmt": "Principle",
    "line": "A talk track is the most important tool a sales rep has to close deals.",
    "url": "https://www.instagram.com/reel/DgdJhYFQE3V/"
   },
   {
    "x": 1.0,
    "views": 7388,
    "date": "14 Dec 26",
    "topic": "Sales call skills",
    "fmt": "Principle",
    "line": "When you sell to wealthy buyers, be more direct, more concise, and pack more value into every minute.",
    "url": "https://www.instagram.com/reel/Dg78QvdhgOT/"
   },
   {
    "x": 1.0,
    "views": 5532,
    "date": "4 Dec 26",
    "topic": "Setters and back end selling",
    "fmt": "Story",
    "line": "For years I worked with sales teams directly.",
    "url": "https://www.instagram.com/reel/DgiTJYrp8Pg/"
   },
   {
    "x": 1.0,
    "views": 3621,
    "date": "11 Aug 26",
    "topic": "Sales team management",
    "fmt": "Principle",
    "line": "Before you blame your sales team, look at what your marketer is doing.",
    "url": "https://www.instagram.com/reel/Db535Q5DlOJ/"
   },
   {
    "x": 1.0,
    "views": 3529,
    "date": "29 Jul 26",
    "topic": "Sales team management",
    "fmt": "Principle",
    "line": "When a sales team underperforms, everyone blames the closers.",
    "url": "https://www.instagram.com/reel/DbYZc2iiQH-/"
   },
   {
    "x": 0.9,
    "views": 9627,
    "date": "21 Oct 26",
    "topic": "Sales call skills",
    "fmt": "Principle",
    "line": "Deals stall for all kinds of reasons.",
    "url": "https://www.instagram.com/reel/DexG_xhE_dR/"
   },
   {
    "x": 0.9,
    "views": 3483,
    "date": "28 Jul 26",
    "topic": "Sales call skills",
    "fmt": "Story",
    "line": "A client's deals were taking anywhere from nine to sixteen weeks to close, mostly because every lead was getting sent of...",
    "url": "https://www.instagram.com/reel/DbV7R4jjCBD/"
   },
   {
    "x": 0.9,
    "views": 5830,
    "date": "11 Sep 26",
    "topic": "Closer hiring and capacity",
    "fmt": "Principle",
    "line": "Running a closer at 100% capacity feels efficient right up until you look at what stops happening.",
    "url": "https://www.instagram.com/reel/DdKOHw1jT7j/"
   },
   {
    "x": 0.9,
    "views": 4147,
    "date": "21 Jul 26",
    "topic": "Setters and back end selling",
    "fmt": "Principle",
    "line": "Your show rate problem isn't a marketing problem.",
    "url": "https://www.instagram.com/reel/DbDybSxFHna/"
   },
   {
    "x": 0.9,
    "views": 5194,
    "date": "23 Sep 26",
    "topic": "Closer hiring and capacity",
    "fmt": "Principle",
    "line": "Incentives drive everything.",
    "url": "https://www.instagram.com/reel/DdosVjOggcQ/"
   },
   {
    "x": 0.8,
    "views": 3009,
    "date": "31 Jul 26",
    "topic": "Sales team management",
    "fmt": "Principle",
    "line": "Here's the mistake almost every owner makes with their sales team: you teach them something once, it works, so you move ...",
    "url": "https://www.instagram.com/reel/DbdpisBlKHh/"
   },
   {
    "x": 0.8,
    "views": 2915,
    "date": "29 Jul 26",
    "topic": "Setters and back end selling",
    "fmt": "Principle",
    "line": "The highest response rates we see anywhere come from one thing: a real human reaching out instead of automation.",
    "url": "https://www.instagram.com/reel/DbYfi14iSmq/"
   },
   {
    "x": 0.8,
    "views": 2952,
    "date": "30 Jul 26",
    "topic": "Sales call skills",
    "fmt": "Principle",
    "line": "A fully loaded calendar looks productive, but it's the reason your closers ghost the leads you spent real money to book.",
    "url": "https://www.instagram.com/reel/DbbFA0cDtwy/"
   },
   {
    "x": 0.8,
    "views": 4370,
    "date": "25 Sep 26",
    "topic": "Closer hiring and capacity",
    "fmt": "Principle",
    "line": "At about 80% capacity, your closers can still do the three things that actually make them better: follow up, stay on top...",
    "url": "https://www.instagram.com/reel/Ddtu9WQiYpw/"
   },
   {
    "x": 0.8,
    "views": 3900,
    "date": "26 Nov 26",
    "topic": "Educating cold leads on calls",
    "fmt": "Principle",
    "line": "If your sales team can only close leads from organic or webinars, they may be closers who are used to easy deals.",
    "url": "https://www.instagram.com/reel/DgNfIQdhNmP/"
   },
   {
    "x": 0.7,
    "views": 2833,
    "date": "27 Jul 26",
    "topic": "Sales team management",
    "fmt": "Principle",
    "line": "The moment a rep stops believing in the offer, their morale hits the floor and takes your profit with it.",
    "url": "https://www.instagram.com/reel/DbTWIDcjwHb/"
   },
   {
    "x": 0.7,
    "views": 5652,
    "date": "11 Nov 26",
    "topic": "Setters and back end selling",
    "fmt": "Principle",
    "line": "Your sales team could be losing deals before a closer ever gets on the phone.",
    "url": "https://www.instagram.com/reel/Dfm3JXZnHEv/"
   },
   {
    "x": 0.7,
    "views": 3089,
    "date": "22 Jul 26",
    "topic": "Setters and back end selling",
    "fmt": "Principle",
    "line": "You're spending thousands to get leads on the calendar and then handing them to a setter who makes your business look am...",
    "url": "https://www.instagram.com/reel/DbGXQ2KEZfo/"
   },
   {
    "x": 0.7,
    "views": 6154,
    "date": "28 Aug 26",
    "topic": "Educating cold leads on calls",
    "fmt": "Story",
    "line": "Here's what came up in a full breakdown with a 400K a month founder.",
    "url": "https://www.instagram.com/reel/Dcl9NIjl6cv/"
   },
   {
    "x": 0.6,
    "views": 3905,
    "date": "8 Dec 26",
    "topic": "Setters and back end selling",
    "fmt": "Principle",
    "line": "Imagine calling customer service, explaining your whole problem, and then getting transferred to someone who already kno...",
    "url": "https://www.instagram.com/reel/Dgs67ilsD2i/"
   },
   {
    "x": 0.6,
    "views": 3925,
    "date": "5 Oct 26",
    "topic": "Sales team management",
    "fmt": "Principle",
    "line": "The most consistent, highest closing sales teams we've worked with all share the same trait: accountability paired with ...",
    "url": "https://www.instagram.com/reel/DeIBJ3_ADgC/"
   },
   {
    "x": 0.5,
    "views": 4394,
    "date": "6 Jul 26",
    "topic": "Educating cold leads on calls",
    "fmt": "Principle",
    "line": "The leads aren't bad.",
    "url": "https://www.instagram.com/reel/DadQEyfCtBk/"
   }
  ]
 }
];
const SUBS: Bar[] = [
 [
  "Founder breakdowns",
  9,
  67,
  "2.82"
 ],
 [
  "Inside the business",
  5,
  60,
  "2.50"
 ],
 [
  "Member results",
  10,
  50,
  "1.87"
 ],
 [
  "Churn and retention",
  6,
  50,
  "1.66"
 ],
 [
  "Personal life",
  6,
  50,
  "2.02"
 ],
 [
  "JeremyAi pricing and growth",
  9,
  44,
  "1.72"
 ],
 [
  "Why scale now",
  7,
  43,
  "1.95"
 ],
 [
  "Money and investing",
  17,
  41,
  "1.65"
 ],
 [
  "Getting outside diagnosis",
  5,
  40,
  "1.37"
 ],
 [
  "Roles and ownership",
  5,
  40,
  "1.10"
 ],
 [
  "Meta platform knowledge",
  8,
  38,
  "0.96"
 ],
 [
  "Cars and collections",
  8,
  38,
  "1.64"
 ],
 [
  "Organic and retargeting content",
  20,
  35,
  "1.02"
 ],
 [
  "Scaling trough",
  6,
  33,
  "0.96"
 ],
 [
  "Offer strength",
  10,
  30,
  "1.34"
 ],
 [
  "Show rates and confirmation",
  15,
  27,
  "1.09"
 ],
 [
  "Reputation and proof",
  11,
  27,
  "0.91"
 ],
 [
  "Call funnel and VSL",
  12,
  25,
  "1.12"
 ],
 [
  "AI agents and workflows",
  17,
  24,
  "1.05"
 ],
 [
  "Motivation and discipline",
  18,
  22,
  "1.03"
 ],
 [
  "Why JeremyAi",
  14,
  21,
  "1.01"
 ],
 [
  "JeremyAi features",
  15,
  20,
  "0.91"
 ],
 [
  "Inner Circle and programs",
  10,
  20,
  "1.08"
 ],
 [
  "Showing price upfront",
  5,
  20,
  "1.15"
 ],
 [
  "Who it is for",
  16,
  19,
  "1.07"
 ],
 [
  "Webinar presenting and close",
  12,
  17,
  "0.57"
 ],
 [
  "Speed and execution",
  12,
  17,
  "0.68"
 ],
 [
  "Messaging to pain",
  6,
  17,
  "0.68"
 ],
 [
  "Creative testing and formats",
  7,
  14,
  "1.03"
 ],
 [
  "Pricing and charging more",
  15,
  13,
  "1.21"
 ],
 [
  "Ad fatigue and hooks",
  8,
  12,
  "0.89"
 ],
 [
  "Honesty with numbers",
  13,
  8,
  "0.98"
 ],
 [
  "Opt ins and applications",
  12,
  8,
  "0.88"
 ],
 [
  "Focus and thinking time",
  18,
  6,
  "0.71"
 ],
 [
  "JeremyAi user results",
  20,
  5,
  "0.82"
 ],
 [
  "Decision making",
  16,
  0,
  "0.79"
 ],
 [
  "Identity and beliefs",
  13,
  0,
  "0.81"
 ],
 [
  "Upsells and LTV",
  13,
  0,
  "1.01"
 ],
 [
  "Finding the bottleneck",
  12,
  0,
  "0.90"
 ],
 [
  "Pixel conditioning and targeting",
  11,
  0,
  "0.74"
 ],
 [
  "Scaling ad spend",
  9,
  0,
  "1.01"
 ],
 [
  "Message breadth and niche",
  8,
  0,
  "0.78"
 ],
 [
  "Scaling through discomfort",
  8,
  0,
  "0.82"
 ],
 [
  "Choosing the funnel",
  8,
  0,
  "0.90"
 ],
 [
  "Ad account structure and bidding",
  7,
  0,
  "0.86"
 ],
 [
  "Sales call skills",
  7,
  0,
  "1.02"
 ],
 [
  "Sales team management",
  7,
  0,
  "0.96"
 ],
 [
  "Email, CRM and nurture",
  7,
  0,
  "0.98"
 ],
 [
  "Selling the outcome",
  7,
  0,
  "1.13"
 ],
 [
  "Educating cold leads on calls",
  6,
  0,
  "0.97"
 ],
 [
  "Setters and back end selling",
  6,
  0,
  "0.75"
 ],
 [
  "Closer hiring and capacity",
  6,
  0,
  "1.02"
 ],
 [
  "Hiring and team",
  6,
  0,
  "0.74"
 ],
 [
  "Unique mechanism and moat",
  6,
  0,
  "0.87"
 ],
 [
  "Not overreacting to results",
  5,
  0,
  "0.57"
 ],
 [
  "Cold traffic webinars",
  5,
  0,
  "1.17"
 ],
 [
  "Front end and lead quality",
  5,
  0,
  "0.92"
 ],
 [
  "Messaging ceiling",
  5,
  0,
  "0.67"
 ]
];
const OPENERS: Group[] = [
 {
  "title": "Names a revenue band, like $100K to $300K a month",
  "bar": [
   "Names a revenue band, like $100K to $300K a month",
   12,
   75,
   "2.85"
  ],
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
    "x": 4.0,
    "views": 23119,
    "date": "14 Oct 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "Businesses doing $100K to $300K a month tend to overcomplicate everything about getting to the next level.",
    "url": "https://www.instagram.com/reel/Deew2mPFlRH/"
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
    "x": 2.9,
    "views": 28561,
    "date": "20 Oct 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "What got you to $100K to $300K a month usually won’t get you much further.",
    "url": "https://www.instagram.com/reel/DeupJUQCDt9/"
   },
   {
    "x": 2.8,
    "views": 26062,
    "date": "25 Aug 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder doing 3 to 400K a month sat down with me in Miami and admitted he was stalled with no clear reasons why.",
    "url": "https://www.instagram.com/reel/Dcd6PFjH9rq/"
   },
   {
    "x": 2.6,
    "views": 13834,
    "date": "25 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "The pattern I see most often in the 100 to 300K a month range is people who genuinely feel busy, engaged, and overwhelme...",
    "url": "https://www.instagram.com/reel/Ddt129ODKq0/"
   },
   {
    "x": 2.2,
    "views": 11713,
    "date": "4 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "Some of my staff are wealthier than founders I coach who make $100K to $300K a month.",
    "url": "https://www.instagram.com/reel/DgiMQAdta5k/"
   },
   {
    "x": 1.9,
    "views": 18827,
    "date": "22 Oct 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "How did I know $100K to $300K a month wasn’t enough?",
    "url": "https://www.instagram.com/reel/DezQWeMDJ_X/"
   },
   {
    "x": 1.8,
    "views": 7813,
    "date": "1 Dec 26",
    "topic": "Selling the outcome",
    "fmt": "Principle",
    "line": "If you charge thousands a month for software, stop selling it like software.",
    "url": "https://www.instagram.com/reel/DgakzGah3wv/"
   },
   {
    "x": 1.5,
    "views": 8416,
    "date": "14 Sep 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "I've watched people at 200 to 400K a month stall out completely, and it's almost never a strategy problem.",
    "url": "https://www.instagram.com/reel/DdR1oRZgGfh/"
   }
  ]
 },
 {
  "title": "Starts with a person: a founder, a member, a client",
  "bar": [
   "Starts with a person: a founder, a member, a client",
   18,
   50,
   "2.11"
  ],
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
    "x": 3.0,
    "views": 31894,
    "date": "26 Aug 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "A founder told me he dropped 50 grand on a watch and made the call in two days.",
    "url": "https://www.instagram.com/reel/Dcgl_tGH9zT/"
   },
   {
    "x": 2.8,
    "views": 26062,
    "date": "25 Aug 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder doing 3 to 400K a month sat down with me in Miami and admitted he was stalled with no clear reasons why.",
    "url": "https://www.instagram.com/reel/Dcd6PFjH9rq/"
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
    "x": 2.5,
    "views": 13986,
    "date": "7 Dec 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "Two members of my Inner Circle just made the top 10 of Australia’s fastest growing companies, at number 7 and number 8.",
    "url": "https://www.instagram.com/reel/Dgpz5SGSGWC/"
   },
   {
    "x": 2.4,
    "views": 20729,
    "date": "6 Nov 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder I spoke with went from $80K to $100K to $240K in 90 days, and then asked me whether he should move into a new ...",
    "url": "https://www.instagram.com/reel/DfaapEFgsgO/"
   },
   {
    "x": 1.8,
    "views": 17622,
    "date": "23 Oct 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A member came into JeremyAi expecting a modest improvement on his webinar.",
    "url": "https://www.instagram.com/reel/De18E1IDf12/"
   },
   {
    "x": 1.7,
    "views": 8765,
    "date": "4 Dec 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Story",
    "line": "Two clients who were paying me $10,000 a month decided to switch to JeremyAi for $1,000 a month instead.",
    "url": "https://www.instagram.com/reel/DgiFuoZqeQx/"
   },
   {
    "x": 1.7,
    "views": 8424,
    "date": "2 Dec 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A member ran his sales call analysis through JeremyAi, and it flagged something he’d missed: he didn’t have a sales prob...",
    "url": "https://www.instagram.com/reel/DgdXS2EhqrD/"
   },
   {
    "x": 1.4,
    "views": 11488,
    "date": "2 Nov 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder I worked with went from $1.4 million a month down to $700K a month.",
    "url": "https://www.instagram.com/reel/DfPy3bRj4vj/"
   },
   {
    "x": 1.2,
    "views": 8244,
    "date": "15 Dec 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "A member of one of my programs joined at $30K a month.",
    "url": "https://www.instagram.com/reel/Dg-uzptoD_I/"
   },
   {
    "x": 0.9,
    "views": 6432,
    "date": "6 Oct 26",
    "topic": "Selling the outcome",
    "fmt": "Story",
    "line": "A founder was selling a $4K program teaching people to become creators who land brand deals.",
    "url": "https://www.instagram.com/reel/DeKRV9ujXbL/"
   },
   {
    "x": 0.9,
    "views": 3483,
    "date": "28 Jul 26",
    "topic": "Sales call skills",
    "fmt": "Story",
    "line": "A client's deals were taking anywhere from nine to sixteen weeks to close, mostly because every lead was getting sent of...",
    "url": "https://www.instagram.com/reel/DbV7R4jjCBD/"
   },
   {
    "x": 0.6,
    "views": 4121,
    "date": "5 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Story",
    "line": "A founder told me he spends his week giving half effort to 40 different things.",
    "url": "https://www.instagram.com/reel/DeH6W5-jXgd/"
   },
   {
    "x": 0.5,
    "views": 3950,
    "date": "10 Sep 26",
    "topic": "Reputation and proof",
    "fmt": "Story",
    "line": "One guy sat at a 40% show rate because an old business partner of his had been hit by the SEC and that name came up when...",
    "url": "https://www.instagram.com/reel/DdHHCktCEIK/"
   }
  ]
 },
 {
  "title": "A $ or revenue figure in the first line",
  "bar": [
   "A $ or revenue figure in the first line",
   52,
   46,
   "1.85"
  ],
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
    "views": 28906,
    "date": "12 Oct 26",
    "topic": "Meta platform knowledge",
    "fmt": "Story",
    "line": "A business doing $6 million a month was on the edge of collapse.",
    "url": "https://www.instagram.com/reel/DeZnD_Xk5wC/"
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
    "views": 17153,
    "date": "2 Dec 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A member thought he had lost a $100K deal.",
    "url": "https://www.instagram.com/reel/Dgc76-yNIpv/"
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
    "views": 41954,
    "date": "16 Oct 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "I sat down with a founder doing $400K a month who wants to hit $1M a month in 60 days.",
    "url": "https://www.instagram.com/reel/DekINuXCYqf/"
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
    "x": 3.2,
    "views": 19344,
    "date": "15 Sep 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "Between 100K and 300K a month, everything feels harder than it should.",
    "url": "https://www.instagram.com/reel/DdUF3YFjX0z/"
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
    "x": 2.9,
    "views": 28561,
    "date": "20 Oct 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "What got you to $100K to $300K a month usually won’t get you much further.",
    "url": "https://www.instagram.com/reel/DeupJUQCDt9/"
   },
   {
    "x": 2.8,
    "views": 26062,
    "date": "25 Aug 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder doing 3 to 400K a month sat down with me in Miami and admitted he was stalled with no clear reasons why.",
    "url": "https://www.instagram.com/reel/Dcd6PFjH9rq/"
   },
   {
    "x": 2.6,
    "views": 13834,
    "date": "25 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "The pattern I see most often in the 100 to 300K a month range is people who genuinely feel busy, engaged, and overwhelme...",
    "url": "https://www.instagram.com/reel/Ddt129ODKq0/"
   },
   {
    "x": 2.4,
    "views": 20729,
    "date": "6 Nov 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder I spoke with went from $80K to $100K to $240K in 90 days, and then asked me whether he should move into a new ...",
    "url": "https://www.instagram.com/reel/DfaapEFgsgO/"
   },
   {
    "x": 2.4,
    "views": 17589,
    "date": "30 Oct 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "In 2025, my education company hit $10 million in cash collected.",
    "url": "https://www.instagram.com/reel/DfH9oWJDzL0/"
   },
   {
    "x": 2.3,
    "views": 17419,
    "date": "7 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Story",
    "line": "Inner Circle started at $1,500 a month.",
    "url": "https://www.instagram.com/reel/DeMohXaCF5H/"
   },
   {
    "x": 2.2,
    "views": 11713,
    "date": "4 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "Some of my staff are wealthier than founders I coach who make $100K to $300K a month.",
    "url": "https://www.instagram.com/reel/DgiMQAdta5k/"
   },
   {
    "x": 2.0,
    "views": 11415,
    "date": "23 Sep 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "People ask me how to get to their first 100K and I tell them straight up that I don't have content for them.",
    "url": "https://www.instagram.com/reel/DdozBQPkT5R/"
   },
   {
    "x": 1.9,
    "views": 18827,
    "date": "22 Oct 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "How did I know $100K to $300K a month wasn’t enough?",
    "url": "https://www.instagram.com/reel/DezQWeMDJ_X/"
   },
   {
    "x": 1.8,
    "views": 16473,
    "date": "27 Oct 26",
    "topic": "Member trophies",
    "fmt": "Story",
    "line": "One Inner Circle member joined already doing $600K a month.",
    "url": "https://www.instagram.com/reel/DfAPM8cAQgs/"
   },
   {
    "x": 1.7,
    "views": 8765,
    "date": "4 Dec 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Story",
    "line": "Two clients who were paying me $10,000 a month decided to switch to JeremyAi for $1,000 a month instead.",
    "url": "https://www.instagram.com/reel/DgiFuoZqeQx/"
   },
   {
    "x": 1.6,
    "views": 8480,
    "date": "15 Jul 26",
    "topic": "Cold traffic webinars",
    "fmt": "Story",
    "line": "$100k in ad spend.",
    "url": "https://www.instagram.com/reel/Da0VrWMjOTj/"
   },
   {
    "x": 1.5,
    "views": 8416,
    "date": "14 Sep 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "I've watched people at 200 to 400K a month stall out completely, and it's almost never a strategy problem.",
    "url": "https://www.instagram.com/reel/DdR1oRZgGfh/"
   },
   {
    "x": 1.4,
    "views": 11488,
    "date": "2 Nov 26",
    "topic": "Founder breakdowns",
    "fmt": "Story",
    "line": "A founder I worked with went from $1.4 million a month down to $700K a month.",
    "url": "https://www.instagram.com/reel/DfPy3bRj4vj/"
   },
   {
    "x": 1.4,
    "views": 13639,
    "date": "4 Sep 26",
    "topic": "Inner Circle and programs",
    "fmt": "Story",
    "line": "One of our members hit 400K in a month and told me it was printing.",
    "url": "https://www.instagram.com/reel/Dc3_MWFDXrp/"
   },
   {
    "x": 1.3,
    "views": 7850,
    "date": "10 Dec 26",
    "topic": "Unique mechanism and moat",
    "fmt": "Story",
    "line": "This year, two business owners I'd handed million dollar a month trophies to saw their offers shut down.",
    "url": "https://www.instagram.com/reel/Dgxu6zVwPbo/"
   },
   {
    "x": 1.3,
    "views": 10311,
    "date": "2 Nov 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "An Inner Circle member ran a VA placement service at about $1,000 a month, and his paid ads kept losing money, sitting a...",
    "url": "https://www.instagram.com/reel/DfPrwx1CuaR/"
   },
   {
    "x": 1.2,
    "views": 7345,
    "date": "14 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "When someone who can easily afford a $10K a month investment hesitates on the price, it usually isn’t about the money.",
    "url": "https://www.instagram.com/reel/Dee3xM_jrWu/"
   },
   {
    "x": 1.2,
    "views": 10506,
    "date": "18 Nov 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "Nobody gets to $10M a month on one strategy.",
    "url": "https://www.instagram.com/reel/Df5GdzFoc9Z/"
   },
   {
    "x": 1.2,
    "views": 8244,
    "date": "15 Dec 26",
    "topic": "Member results",
    "fmt": "Story",
    "line": "A member of one of my programs joined at $30K a month.",
    "url": "https://www.instagram.com/reel/Dg-uzptoD_I/"
   },
   {
    "x": 1.1,
    "views": 13076,
    "date": "19 Oct 26",
    "topic": "Cold traffic webinars",
    "fmt": "Principle",
    "line": "Most of the owners who recently crossed $1M a month are running two to three live webinars a week.",
    "url": "https://www.instagram.com/reel/Der2of2jaup/"
   },
   {
    "x": 1.0,
    "views": 6738,
    "date": "14 Dec 26",
    "topic": "Choosing the funnel",
    "fmt": "Story",
    "line": "This year, more of the million dollar a month trophies I handed out went to founders running live webinars than any othe...",
    "url": "https://www.instagram.com/reel/Dg8DgaPIeGQ/"
   },
   {
    "x": 0.9,
    "views": 6432,
    "date": "6 Oct 26",
    "topic": "Selling the outcome",
    "fmt": "Story",
    "line": "A founder was selling a $4K program teaching people to become creators who land brand deals.",
    "url": "https://www.instagram.com/reel/DeKRV9ujXbL/"
   },
   {
    "x": 0.9,
    "views": 11693,
    "date": "19 Oct 26",
    "topic": "Upsells and LTV",
    "fmt": "Story",
    "line": "I sat down with a business doing about $600,000 a month entirely from a subscription under $100 a month.",
    "url": "https://www.instagram.com/reel/Dero24kG3GX/"
   },
   {
    "x": 0.9,
    "views": 8267,
    "date": "27 Jun 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Comment “mastermind” for the application link to join DISCLAIMER: your odds of ever hitting $1M/mo are near impossible a...",
    "url": "https://www.instagram.com/reel/DaGhtuExC1a/"
   },
   {
    "x": 0.8,
    "views": 8656,
    "date": "20 Oct 26",
    "topic": "Member trophies",
    "fmt": "Story",
    "line": "At our latest Inner Circle mastermind, four members received their first $1M a month trophies, and one member received o...",
    "url": "https://www.instagram.com/reel/DeuN1_bCFHw/"
   },
   {
    "x": 0.8,
    "views": 3723,
    "date": "21 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "His cost per qualified call was stuck above $400.",
    "url": "https://www.instagram.com/reel/DbEHB_1FHbt/"
   },
   {
    "x": 0.8,
    "views": 8087,
    "date": "25 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Story",
    "line": "Here's the AI stack behind a million dollar a month business.",
    "url": "https://www.instagram.com/reel/DceVxlhATxB/"
   },
   {
    "x": 0.7,
    "views": 5634,
    "date": "12 Nov 26",
    "topic": "Scaling through discomfort",
    "fmt": "Principle",
    "line": "Hitting $1M a month is much harder than most people admit.",
    "url": "https://www.instagram.com/reel/Dfpb5wigSKm/"
   },
   {
    "x": 0.7,
    "views": 7009,
    "date": "23 Oct 26",
    "topic": "Member trophies",
    "fmt": "Story",
    "line": "Four Inner Circle members got their first $1M a month trophy, all within a 30-day stretch.",
    "url": "https://www.instagram.com/reel/De11PrfCIr7/"
   },
   {
    "x": 0.7,
    "views": 6154,
    "date": "28 Aug 26",
    "topic": "Educating cold leads on calls",
    "fmt": "Story",
    "line": "Here's what came up in a full breakdown with a 400K a month founder.",
    "url": "https://www.instagram.com/reel/Dcl9NIjl6cv/"
   },
   {
    "x": 0.7,
    "views": 5779,
    "date": "10 Nov 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "It's much easier to help a business that's already doing well grow even more than it is to help someone under $100K a mo...",
    "url": "https://www.instagram.com/reel/Dfk0s20mxN8/"
   },
   {
    "x": 0.6,
    "views": 5740,
    "date": "28 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "People always ask me what one thing they can do to hit $1M a month.",
    "url": "https://www.instagram.com/reel/DfCtUXtiqKq/"
   },
   {
    "x": 0.5,
    "views": 4735,
    "date": "17 Nov 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "People running businesses above $1M a month almost never sit on a problem.",
    "url": "https://www.instagram.com/reel/Df2hnAyuzyW/"
   },
   {
    "x": 0.5,
    "views": 5622,
    "date": "26 Aug 26",
    "topic": "Inside the business",
    "fmt": "Story",
    "line": "These are the exact systems that took my business to a million a month in recurring revenue.",
    "url": "https://www.instagram.com/reel/DcgfKRgDDCR/"
   }
  ]
 },
 {
  "title": "Starts with I, My or We",
  "bar": [
   "Starts with I, My or We",
   23,
   39,
   "1.22"
  ],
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
    "x": 4.8,
    "views": 42282,
    "date": "16 Nov 26",
    "topic": "Motivation and discipline",
    "fmt": "Principle",
    "line": "I’m back - let’s get richer",
    "url": "https://www.instagram.com/reel/DfzsZkrxXA5/"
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
    "x": 2.5,
    "views": 17935,
    "date": "17 Dec 26",
    "topic": "Personal life",
    "fmt": "Story",
    "line": "I’ll make sure we beat the editing team for that one boys",
    "url": "https://www.instagram.com/reel/DhCFtDUxDCB/"
   },
   {
    "x": 2.5,
    "views": 14321,
    "date": "9 Dec 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "I’m strongly in favor of showing your price upfront, especially when you sell to wealthy buyers.",
    "url": "https://www.instagram.com/reel/DgvY2h5htsM/"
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
    "x": 2.2,
    "views": 12447,
    "date": "8 Dec 26",
    "topic": "Churn and retention",
    "fmt": "Story",
    "line": "I'm trying to cut my churn in half.",
    "url": "https://www.instagram.com/reel/DgsfZAIRyrD/"
   },
   {
    "x": 1.8,
    "views": 12376,
    "date": "14 Oct 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "I’ve believed in identity shift for a long time.",
    "url": "https://www.instagram.com/reel/DefMU09DHzr/"
   },
   {
    "x": 1.5,
    "views": 8416,
    "date": "14 Sep 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "I've watched people at 200 to 400K a month stall out completely, and it's almost never a strategy problem.",
    "url": "https://www.instagram.com/reel/DdR1oRZgGfh/"
   },
   {
    "x": 1.2,
    "views": 7276,
    "date": "14 Sep 26",
    "topic": "Personal life",
    "fmt": "Story",
    "line": "I stopped treating books like something to complete and started treating them like something to take from.",
    "url": "https://www.instagram.com/reel/DdR8gLVCnnu/"
   },
   {
    "x": 1.1,
    "views": 7528,
    "date": "14 Oct 26",
    "topic": "Selling the outcome",
    "fmt": "Story",
    "line": "I put a call to action in almost everything I make.",
    "url": "https://www.instagram.com/reel/DefFflmkwoy/"
   },
   {
    "x": 1.1,
    "views": 6381,
    "date": "15 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Story",
    "line": "We added one video at the top of the process and the show rate went up 19%, the sales cycle collapsed by four days, and ...",
    "url": "https://www.instagram.com/reel/DdUac0_E1fO/"
   },
   {
    "x": 1.1,
    "views": 11483,
    "date": "27 Aug 26",
    "topic": "Focus and thinking time",
    "fmt": "Story",
    "line": "I asked a founder how much of his day is proactive.",
    "url": "https://www.instagram.com/reel/DcjRnUmAG2N/"
   },
   {
    "x": 1.0,
    "views": 8100,
    "date": "3 Nov 26",
    "topic": "Honesty with numbers",
    "fmt": "Story",
    "line": "I don’t lie to myself about my numbers, ever.",
    "url": "https://www.instagram.com/reel/DfSzFVXlNvF/"
   },
   {
    "x": 0.9,
    "views": 11693,
    "date": "19 Oct 26",
    "topic": "Upsells and LTV",
    "fmt": "Story",
    "line": "I sat down with a business doing about $600,000 a month entirely from a subscription under $100 a month.",
    "url": "https://www.instagram.com/reel/Dero24kG3GX/"
   },
   {
    "x": 0.8,
    "views": 4460,
    "date": "7 Dec 26",
    "topic": "Agencies",
    "fmt": "Story",
    "line": "We once took on a client who had gone through six to eight agencies, switching about every 60 days.",
    "url": "https://www.instagram.com/reel/DgqBgujtWuR/"
   },
   {
    "x": 0.7,
    "views": 5608,
    "date": "21 Aug 26",
    "topic": "JeremyAi pricing and growth",
    "fmt": "Principle",
    "line": "We don't let just anyone buy this.",
    "url": "https://www.instagram.com/reel/DcT7su9EV6x/"
   },
   {
    "x": 0.7,
    "views": 6384,
    "date": "26 Oct 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "I’m very pro revealing your price, especially when you’re selling to wealthy buyers.",
    "url": "https://www.instagram.com/reel/De-F4L5jZQ7/"
   },
   {
    "x": 0.6,
    "views": 7773,
    "date": "16 Oct 26",
    "topic": "Organic and retargeting content",
    "fmt": "Story",
    "line": "I treat my YouTube channel like a TV network.",
    "url": "https://www.instagram.com/reel/DekPCBEgOnZ/"
   },
   {
    "x": 0.6,
    "views": 3397,
    "date": "9 Dec 26",
    "topic": "Money and investing",
    "fmt": "Principle",
    "line": "I think of building wealth like climbing a mountain.",
    "url": "https://www.instagram.com/reel/DgvR-YtOyWl/"
   },
   {
    "x": 0.5,
    "views": 5018,
    "date": "27 Oct 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "I use a concept called the data hierarchy.",
    "url": "https://www.instagram.com/reel/DfAqqcJlnhv/"
   }
  ]
 },
 {
  "title": "A percentage anywhere in the caption",
  "bar": [
   "A percentage anywhere in the caption",
   28,
   29,
   "1.24"
  ],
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
    "views": 19750,
    "date": "21 Jul 26",
    "topic": "Show rates and confirmation",
    "fmt": "Story",
    "line": "75% show rate.",
    "url": "https://www.instagram.com/reel/DbD8vGwgaVX/"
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
    "x": 2.9,
    "views": 21249,
    "date": "15 Oct 26",
    "topic": "Organic and retargeting content",
    "fmt": "Story",
    "line": "For 30 days I ignored every organic rule I was ever taught.",
    "url": "https://www.instagram.com/reel/DehVyUDjISU/"
   },
   {
    "x": 2.2,
    "views": 12853,
    "date": "23 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Story",
    "line": "One of our clients runs a cold paid ads call funnel on a 22,000 dollar offer and holds a show rate above 75% with a clos...",
    "url": "https://www.instagram.com/reel/DdolfaqjGHk/"
   },
   {
    "x": 1.9,
    "views": 18827,
    "date": "22 Oct 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "How did I know $100K to $300K a month wasn’t enough?",
    "url": "https://www.instagram.com/reel/DezQWeMDJ_X/"
   },
   {
    "x": 1.8,
    "views": 11566,
    "date": "2 Oct 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "When someone sends me a pile of account data and asks me to fix their ads, my first question is whether the ads are even...",
    "url": "https://www.instagram.com/reel/Dd_wycBiNRd/"
   },
   {
    "x": 1.8,
    "views": 17622,
    "date": "23 Oct 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A member came into JeremyAi expecting a modest improvement on his webinar.",
    "url": "https://www.instagram.com/reel/De18E1IDf12/"
   },
   {
    "x": 1.6,
    "views": 8480,
    "date": "15 Jul 26",
    "topic": "Cold traffic webinars",
    "fmt": "Story",
    "line": "$100k in ad spend.",
    "url": "https://www.instagram.com/reel/Da0VrWMjOTj/"
   },
   {
    "x": 1.4,
    "views": 10368,
    "date": "16 Dec 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "Most founders running a call funnel can't say whether their numbers are good, only whether the month felt good.",
    "url": "https://www.instagram.com/reel/DhA-wt0JAxM/"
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
    "views": 9588,
    "date": "8 Jul 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "Over 70% of people are lying on your application and you're making business decisions based on their answers.",
    "url": "https://www.instagram.com/reel/DaiUH-QmluT/"
   },
   {
    "x": 1.1,
    "views": 6381,
    "date": "15 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Story",
    "line": "We added one video at the top of the process and the show rate went up 19%, the sales cycle collapsed by four days, and ...",
    "url": "https://www.instagram.com/reel/DdUac0_E1fO/"
   },
   {
    "x": 1.1,
    "views": 7278,
    "date": "23 Nov 26",
    "topic": "Who it is for",
    "fmt": "Story",
    "line": "The number in your headline decides who shows up.",
    "url": "https://www.instagram.com/reel/DgGMFhghZ58/"
   },
   {
    "x": 0.9,
    "views": 5830,
    "date": "11 Sep 26",
    "topic": "Closer hiring and capacity",
    "fmt": "Principle",
    "line": "Running a closer at 100% capacity feels efficient right up until you look at what stops happening.",
    "url": "https://www.instagram.com/reel/DdKOHw1jT7j/"
   },
   {
    "x": 0.9,
    "views": 8267,
    "date": "27 Jun 26",
    "topic": "Inner Circle and programs",
    "fmt": "Principle",
    "line": "Comment “mastermind” for the application link to join DISCLAIMER: your odds of ever hitting $1M/mo are near impossible a...",
    "url": "https://www.instagram.com/reel/DaGhtuExC1a/"
   },
   {
    "x": 0.8,
    "views": 4370,
    "date": "25 Sep 26",
    "topic": "Closer hiring and capacity",
    "fmt": "Principle",
    "line": "At about 80% capacity, your closers can still do the three things that actually make them better: follow up, stay on top...",
    "url": "https://www.instagram.com/reel/Ddtu9WQiYpw/"
   },
   {
    "x": 0.7,
    "views": 6595,
    "date": "27 Oct 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "A good opt-in rate is somewhere between 20% and 50%.",
    "url": "https://www.instagram.com/reel/DfAWCj5DfFw/"
   },
   {
    "x": 0.6,
    "views": 5312,
    "date": "5 Nov 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A JeremyAi user took her webinar retention from 40% to over 90%.",
    "url": "https://www.instagram.com/reel/DfXhMjAj4e0/"
   },
   {
    "x": 0.6,
    "views": 2898,
    "date": "20 Jul 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A JeremyAi user lifted their show rate 41% just by getting tailored advice on what to say between the book and the call.",
    "url": "https://www.instagram.com/reel/DbBiNj6jN7R/"
   },
   {
    "x": 0.5,
    "views": 3232,
    "date": "21 Sep 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Side projects feel productive, but most of them end up contributing maybe 10% of your total business while pulling your ...",
    "url": "https://www.instagram.com/reel/Ddj3M82DeUD/"
   },
   {
    "x": 0.5,
    "views": 5463,
    "date": "26 Aug 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "A sales trainer took her webinar from a 7% booking rate to 25% by doing one thing: exporting the transcript, dropping it...",
    "url": "https://www.instagram.com/reel/DchCYfEjhdF/"
   },
   {
    "x": 0.5,
    "views": 3950,
    "date": "10 Sep 26",
    "topic": "Reputation and proof",
    "fmt": "Story",
    "line": "One guy sat at a 40% show rate because an old business partner of his had been hit by the SEC and that name came up when...",
    "url": "https://www.instagram.com/reel/DdHHCktCEIK/"
   },
   {
    "x": 0.5,
    "views": 4844,
    "date": "27 Aug 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "The gap between a 15% booking rate and a 30% one usually isn't the content.",
    "url": "https://www.instagram.com/reel/DcjfSPdjbJ-/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "24 Nov 26",
    "topic": "Scaling trough",
    "fmt": "Principle",
    "line": "Paid advertising rarely burns 100% of your money.",
    "url": "https://www.instagram.com/reel/DgIcYxkCFDy/"
   }
  ]
 },
 {
  "title": "First line is a question",
  "bar": [
   "First line is a question",
   17,
   12,
   "1.04"
  ],
  "posts": [
   {
    "x": 2.1,
    "views": 13206,
    "date": "8 Oct 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "Why pinball?",
    "url": "https://www.instagram.com/reel/DePbQPMx471/"
   },
   {
    "x": 2.1,
    "views": 9203,
    "date": "1 Dec 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "Should AI be running your Meta ads?",
    "url": "https://www.instagram.com/reel/Dgad6VShroe/"
   },
   {
    "x": 1.9,
    "views": 18827,
    "date": "22 Oct 26",
    "topic": "Money and investing",
    "fmt": "Story",
    "line": "How did I know $100K to $300K a month wasn’t enough?",
    "url": "https://www.instagram.com/reel/DezQWeMDJ_X/"
   },
   {
    "x": 1.7,
    "views": 9087,
    "date": "26 Sep 26",
    "topic": "Cars and collections",
    "fmt": "Story",
    "line": "What’s your favorite thing to collect?",
    "url": "https://www.instagram.com/reel/DdwSyu8xAGb/"
   },
   {
    "x": 1.6,
    "views": 9423,
    "date": "9 Dec 26",
    "topic": "Opt ins and applications",
    "fmt": "Story",
    "line": "If your ideal customer is already wealthy, how do you create more revenue from them?",
    "url": "https://www.instagram.com/reel/DgvLKAVvsVd/"
   },
   {
    "x": 1.5,
    "views": 11553,
    "date": "3 Nov 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "Should you sell to buyers who are less financially qualified than your core customer?",
    "url": "https://www.instagram.com/reel/DfSQxXICGN_/"
   },
   {
    "x": 1.2,
    "views": 7234,
    "date": "18 Sep 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Before you build your next offer, decide one thing first: is it transactional or recurring?",
    "url": "https://www.instagram.com/reel/Ddbteb4DaWT/"
   },
   {
    "x": 1.1,
    "views": 7153,
    "date": "5 Oct 26",
    "topic": "Front end and lead quality",
    "fmt": "Principle",
    "line": "Frustrated that unqualified people keep showing up in your funnel?",
    "url": "https://www.instagram.com/reel/DeHlyNvitcT/"
   },
   {
    "x": 1.0,
    "views": 6065,
    "date": "25 Nov 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "Whether you show your price before the sales call comes down to one question: do you want more calls that are less quali...",
    "url": "https://www.instagram.com/reel/DgLBL1zOfpp/"
   },
   {
    "x": 1.0,
    "views": 5871,
    "date": "10 Dec 26",
    "topic": "Creative testing and formats",
    "fmt": "Story",
    "line": "Should personal brands use AI in their ad creatives?",
    "url": "https://www.instagram.com/reel/DgxikZRyskE/"
   },
   {
    "x": 0.8,
    "views": 5188,
    "date": "8 Oct 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Every week, ask yourself one question: what could take my business down right now?",
    "url": "https://www.instagram.com/reel/DePh0R4jMKt/"
   },
   {
    "x": 0.8,
    "views": 5424,
    "date": "21 Sep 26",
    "topic": "Roles and ownership",
    "fmt": "Principle",
    "line": "Before adding another channel, ask yourself one question: do you and your team actually have the testing bandwidth?",
    "url": "https://www.instagram.com/reel/Ddjit1iDpJ1/"
   },
   {
    "x": 0.8,
    "views": 6795,
    "date": "9 Nov 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "If you’ve switched to a new offer, should you promote it to the audience you built for the old one?",
    "url": "https://www.instagram.com/reel/Dfhtj5qkrpk/"
   },
   {
    "x": 0.8,
    "views": 5597,
    "date": "10 Dec 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "Ever built an AI workflow and realized it's not doing what you wanted?",
    "url": "https://www.instagram.com/reel/DgyEjz8iZfU/"
   },
   {
    "x": 0.8,
    "views": 6960,
    "date": "29 Jun 26",
    "topic": "Ad fatigue and hooks",
    "fmt": "Principle",
    "line": "That winning ad you've been scaling?",
    "url": "https://www.instagram.com/reel/DaLhDGfgbwV/"
   },
   {
    "x": 0.6,
    "views": 3471,
    "date": "25 Nov 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Every webinar comes down to one decision: do you want a higher volume of people, or a smaller group that’s far more qual...",
    "url": "https://www.instagram.com/reel/DgLO74iCgYG/"
   },
   {
    "x": 0.6,
    "views": 3615,
    "date": "8 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "One of the best decision making questions in business is simple: what can I amplify right now?",
    "url": "https://www.instagram.com/reel/DePavZACG9M/"
   }
  ]
 },
 {
  "title": "Starts with You or Your",
  "bar": [
   "Starts with You or Your",
   85,
   9,
   "0.91"
  ],
  "posts": [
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
    "x": 3.0,
    "views": 18323,
    "date": "30 Sep 26",
    "topic": "Messaging to pain",
    "fmt": "Principle",
    "line": "Your ideal buyer should read your copy and feel like it was written by someone who operates at their level.",
    "url": "https://www.instagram.com/reel/Dd7JMBzjKSo/"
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
    "views": 16327,
    "date": "10 Dec 26",
    "topic": "Authentic personal brand",
    "fmt": "Principle",
    "line": "If you run a personal brand and want to take your face out of the business, think hard before you do it.",
    "url": "https://www.instagram.com/reel/Dgx9nm_hNiz/"
   },
   {
    "x": 2.2,
    "views": 7903,
    "date": "4 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "If you're still doing your marketing the old way, you're leaving an enormous amount on the table.",
    "url": "https://www.instagram.com/reel/Dbn8fZlknmm/"
   },
   {
    "x": 2.2,
    "views": 8271,
    "date": "10 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "If you are still listening to sales calls yourself, you are burning a couple hundred hours a year on work an agent can d...",
    "url": "https://www.instagram.com/reel/Db3ZBe-jaUe/"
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
    "x": 2.1,
    "views": 12775,
    "date": "10 Dec 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "Your audience notices sameness before they notice your message.",
    "url": "https://www.instagram.com/reel/Dgx2zRrhQTj/"
   },
   {
    "x": 1.9,
    "views": 16160,
    "date": "12 Nov 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "Your goals don’t have to match mine, but you should stop hiding them.",
    "url": "https://www.instagram.com/reel/DfpwhiegbQJ/"
   },
   {
    "x": 1.8,
    "views": 13874,
    "date": "7 Oct 26",
    "topic": "Office",
    "fmt": "Story",
    "line": "You guys like new backdrop or no lol",
    "url": "https://www.instagram.com/reel/DeMuPLHxG5m/"
   },
   {
    "x": 1.8,
    "views": 7813,
    "date": "1 Dec 26",
    "topic": "Selling the outcome",
    "fmt": "Principle",
    "line": "If you charge thousands a month for software, stop selling it like software.",
    "url": "https://www.instagram.com/reel/DgakzGah3wv/"
   },
   {
    "x": 1.7,
    "views": 7483,
    "date": "14 Aug 26",
    "topic": "JeremyAi user results",
    "fmt": "Story",
    "line": "If you're stacking every creative into one ad set, most of them will never see real spend.",
    "url": "https://www.instagram.com/reel/DcBzSRaGoKB/"
   },
   {
    "x": 1.7,
    "views": 12979,
    "date": "7 Jul 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "You think hiding your price gets more calls booked.",
    "url": "https://www.instagram.com/reel/DafvUhPkRlu/"
   },
   {
    "x": 1.6,
    "views": 13555,
    "date": "24 Aug 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "You don't need another course telling you what scaling looks like in theory.",
    "url": "https://www.instagram.com/reel/DcbV8VGk59f/"
   },
   {
    "x": 1.6,
    "views": 12506,
    "date": "30 Oct 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "If you sell a low-ticket offer, build it around getting buyers a result as fast as possible.",
    "url": "https://www.instagram.com/reel/DfIZG5VipZo/"
   },
   {
    "x": 1.5,
    "views": 13719,
    "date": "26 Jun 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Your message might be perfect.",
    "url": "https://www.instagram.com/reel/DaDd_4sCI5G/"
   },
   {
    "x": 1.4,
    "views": 9388,
    "date": "13 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "You're making beautiful ads that don't convert because no one told you what actually works.",
    "url": "https://www.instagram.com/reel/DavgrUxiSgV/"
   },
   {
    "x": 1.4,
    "views": 9698,
    "date": "15 Oct 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "Your identity should stay ahead of your circumstances.",
    "url": "https://www.instagram.com/reel/DehPEjIibQI/"
   },
   {
    "x": 1.3,
    "views": 4413,
    "date": "5 Aug 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "You are not attracting the wrong people by accident.",
    "url": "https://www.instagram.com/reel/DbqhbPSEVgK/"
   },
   {
    "x": 1.2,
    "views": 6955,
    "date": "29 Sep 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "Your capacity ceiling can tell you something important about your pricing.",
    "url": "https://www.instagram.com/reel/Dd4I7urgWZF/"
   },
   {
    "x": 1.2,
    "views": 6901,
    "date": "16 Sep 26",
    "topic": "Choosing the funnel",
    "fmt": "Principle",
    "line": "Your call funnel converts like crazy on organic, so running it on paid ads feels like the obvious next move.",
    "url": "https://www.instagram.com/reel/DdWj4I_jVyG/"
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
    "x": 1.1,
    "views": 6396,
    "date": "4 Dec 26",
    "topic": "Leading the team",
    "fmt": "Principle",
    "line": "Your team is constantly taking in information that shapes what they believe is possible.",
    "url": "https://www.instagram.com/reel/DgiaCOUtlnK/"
   },
   {
    "x": 1.1,
    "views": 4808,
    "date": "27 Nov 26",
    "topic": "Showing price upfront",
    "fmt": "Principle",
    "line": "If you reveal your price, make sure everyone already knows it.",
    "url": "https://www.instagram.com/reel/DgQKtZLow1p/"
   },
   {
    "x": 1.1,
    "views": 6664,
    "date": "8 Oct 26",
    "topic": "Honesty with numbers",
    "fmt": "Principle",
    "line": "If you don't know your actual numbers, you're not making decisions.",
    "url": "https://www.instagram.com/reel/DePvzEniiiD/"
   },
   {
    "x": 1.1,
    "views": 4495,
    "date": "24 Jul 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "Your reminder sequence is beautifully written about things your prospect doesn't care about even slightly.",
    "url": "https://www.instagram.com/reel/DbLq_iSD-jo/"
   },
   {
    "x": 1.1,
    "views": 10627,
    "date": "7 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "Your sales cycle does not start on the call.",
    "url": "https://www.instagram.com/reel/Dc_YsomjUFI/"
   },
   {
    "x": 1.1,
    "views": 4281,
    "date": "13 Aug 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "Your ads aren't underperforming because the pixel is cold.",
    "url": "https://www.instagram.com/reel/Db_AvhBDF9b/"
   },
   {
    "x": 1.1,
    "views": 3736,
    "date": "6 Aug 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "You do not need a new channel.",
    "url": "https://www.instagram.com/reel/Dbs_LlJDHCX/"
   },
   {
    "x": 1.1,
    "views": 8269,
    "date": "1 Jul 26",
    "topic": "Ad account structure and bidding",
    "fmt": "Principle",
    "line": "You're running a retargeting campaign that's doing the exact same thing your cold broad campaigns already do.",
    "url": "https://www.instagram.com/reel/DaQZZUhjQru/"
   },
   {
    "x": 1.0,
    "views": 6101,
    "date": "28 Sep 26",
    "topic": "Scaling through discomfort",
    "fmt": "Principle",
    "line": "If you only perform when your back is against the wall, that wears on you over time.",
    "url": "https://www.instagram.com/reel/Dd14y05lXjL/"
   },
   {
    "x": 1.0,
    "views": 9034,
    "date": "17 Nov 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "If you’ve been stuck at a few hundred thousand a month, you probably only have one front door.",
    "url": "https://www.instagram.com/reel/Df2od53t-gs/"
   },
   {
    "x": 1.0,
    "views": 8310,
    "date": "4 Nov 26",
    "topic": "Pricing and charging more",
    "fmt": "Story",
    "line": "Your price tells the market who your offer is for.",
    "url": "https://www.instagram.com/reel/DfU1SuknKeH/"
   },
   {
    "x": 1.0,
    "views": 8021,
    "date": "29 Oct 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Your entry price sets the floor for your AOV.",
    "url": "https://www.instagram.com/reel/DfFYw0VCZKC/"
   },
   {
    "x": 1.0,
    "views": 9755,
    "date": "27 Oct 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "You take seriously whatever you spend serious money on.",
    "url": "https://www.instagram.com/reel/DfAjzUXESgf/"
   },
   {
    "x": 1.0,
    "views": 8808,
    "date": "16 Nov 26",
    "topic": "Upsells and LTV",
    "fmt": "Principle",
    "line": "Your highest priced offer might be doing its best work by making everything else easier to sell.",
    "url": "https://www.instagram.com/reel/DfzvLVVCRxe/"
   },
   {
    "x": 1.0,
    "views": 7402,
    "date": "9 Jul 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "You copied your application questions from someone else's funnel and never asked why those questions were there.",
    "url": "https://www.instagram.com/reel/DalDRIpDE5r/"
   },
   {
    "x": 1.0,
    "views": 3507,
    "date": "4 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "You're sitting on a goldmine and don't even know it.",
    "url": "https://www.instagram.com/reel/Dbn1mJ_DGzy/"
   },
   {
    "x": 1.0,
    "views": 9748,
    "date": "21 Oct 26",
    "topic": "AI agents and workflows",
    "fmt": "Story",
    "line": "If you’re only running one AI task at a time, you’re leaving a lot of productivity on the table.",
    "url": "https://www.instagram.com/reel/Dew5RBmDAkO/"
   },
   {
    "x": 0.9,
    "views": 3456,
    "date": "11 Aug 26",
    "topic": "AI agents and workflows",
    "fmt": "Principle",
    "line": "You should never manually sift through your marketing data again.",
    "url": "https://www.instagram.com/reel/Db5-nYBDVkj/"
   },
   {
    "x": 0.9,
    "views": 4727,
    "date": "18 Aug 26",
    "topic": "Not overreacting to results",
    "fmt": "Principle",
    "line": "You've convinced yourself you know when to intervene.",
    "url": "https://www.instagram.com/reel/DcMbu2Sj97D/"
   },
   {
    "x": 0.9,
    "views": 5407,
    "date": "22 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "Your goals should match the stage of life you're actually in.",
    "url": "https://www.instagram.com/reel/DdmcAMCjhpV/"
   },
   {
    "x": 0.9,
    "views": 5425,
    "date": "15 Sep 26",
    "topic": "Reputation and proof",
    "fmt": "Principle",
    "line": "You do not get to control what's written about you online.",
    "url": "https://www.instagram.com/reel/DdUM04JjeOG/"
   },
   {
    "x": 0.9,
    "views": 4147,
    "date": "21 Jul 26",
    "topic": "Setters and back end selling",
    "fmt": "Principle",
    "line": "Your show rate problem isn't a marketing problem.",
    "url": "https://www.instagram.com/reel/DbDybSxFHna/"
   },
   {
    "x": 0.9,
    "views": 5520,
    "date": "14 Sep 26",
    "topic": "Email, CRM and nurture",
    "fmt": "Principle",
    "line": "You did a good job selling them on booking.",
    "url": "https://www.instagram.com/reel/DdRaNV6gHIn/"
   },
   {
    "x": 0.8,
    "views": 6918,
    "date": "2 Nov 26",
    "topic": "Choosing the funnel",
    "fmt": "Principle",
    "line": "You might think you get to choose your funnel: webinar, call funnel, or low ticket.",
    "url": "https://www.instagram.com/reel/DfQOUVEDHcq/"
   },
   {
    "x": 0.8,
    "views": 6247,
    "date": "7 Oct 26",
    "topic": "Pricing and charging more",
    "fmt": "Principle",
    "line": "Your price should be high enough that buyers take it seriously.",
    "url": "https://www.instagram.com/reel/DeM2NOGD_rW/"
   },
   {
    "x": 0.8,
    "views": 6985,
    "date": "17 Nov 26",
    "topic": "Organic and retargeting content",
    "fmt": "Principle",
    "line": "If you only run paid ads and skip organic content, you’re missing what your best leads do before they buy.",
    "url": "https://www.instagram.com/reel/Df2vU65NWJN/"
   },
   {
    "x": 0.8,
    "views": 4532,
    "date": "14 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "You don't have to switch tools anymore.",
    "url": "https://www.instagram.com/reel/DayFhAWgt0f/"
   },
   {
    "x": 0.8,
    "views": 5167,
    "date": "11 Sep 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "You cannot pursue an opportunity you cannot see, and you cannot see it without the information that makes it visible.",
    "url": "https://www.instagram.com/reel/DdKHRxWDbMd/"
   },
   {
    "x": 0.8,
    "views": 7450,
    "date": "25 Jun 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "Your business is growing but your messaging is stuck talking to the same person it always has.",
    "url": "https://www.instagram.com/reel/DaBbi7ulEcL/"
   },
   {
    "x": 0.8,
    "views": 4576,
    "date": "16 Sep 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "If you're pulling your webinar show rate straight from Zoom's analytics, there's a good chance the number is making you ...",
    "url": "https://www.instagram.com/reel/DdW_QlSkeXx/"
   },
   {
    "x": 0.8,
    "views": 5459,
    "date": "13 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "You're ending your webinar too early because it feels awkward to keep selling.",
    "url": "https://www.instagram.com/reel/DavWY6skzfS/"
   },
   {
    "x": 0.8,
    "views": 6795,
    "date": "9 Nov 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "If you’ve switched to a new offer, should you promote it to the audience you built for the old one?",
    "url": "https://www.instagram.com/reel/Dfhtj5qkrpk/"
   },
   {
    "x": 0.8,
    "views": 6424,
    "date": "3 Nov 26",
    "topic": "Decision making",
    "fmt": "Principle",
    "line": "You’ll never have complete certainty before a big move, and you don’t need it.",
    "url": "https://www.instagram.com/reel/DfSsOBOmS8S/"
   },
   {
    "x": 0.8,
    "views": 4722,
    "date": "8 Dec 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "If you don’t decide who you need to be at each level of growth, your subconscious will decide for you.",
    "url": "https://www.instagram.com/reel/Dgs0HWMFn9K/"
   },
   {
    "x": 0.8,
    "views": 3410,
    "date": "22 Jul 26",
    "topic": "Show rates and confirmation",
    "fmt": "Principle",
    "line": "If you're saving all the \"uncomfortable\" details for the sales call, don't be surprised when nobody shows up to your sal...",
    "url": "https://www.instagram.com/reel/DbGhhOfm0xJ/"
   },
   {
    "x": 0.7,
    "views": 4529,
    "date": "9 Dec 26",
    "topic": "Meta platform knowledge",
    "fmt": "Principle",
    "line": "If you’re deciding where your next ad dollars should go, Meta is still the safest bet for most high ticket product and s...",
    "url": "https://www.instagram.com/reel/Dgu9XtXlahK/"
   },
   {
    "x": 0.7,
    "views": 4639,
    "date": "7 Oct 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "If you only know one way to describe what you sell, you're only reaching the people who think like you.",
    "url": "https://www.instagram.com/reel/DeNK1aYFVXl/"
   },
   {
    "x": 0.7,
    "views": 7444,
    "date": "25 Jun 26",
    "topic": "Messaging to pain",
    "fmt": "Principle",
    "line": "Your audience isn't ignoring you because they don't need what you sell.",
    "url": "https://www.instagram.com/reel/DaA5MBzDXi4/"
   },
   {
    "x": 0.7,
    "views": 7321,
    "date": "22 Oct 26",
    "topic": "Focus and thinking time",
    "fmt": "Principle",
    "line": "Your attention naturally drifts toward the parts of the business you already know how to handle.",
    "url": "https://www.instagram.com/reel/DezeC8cDz0i/"
   },
   {
    "x": 0.7,
    "views": 5652,
    "date": "11 Nov 26",
    "topic": "Setters and back end selling",
    "fmt": "Principle",
    "line": "Your sales team could be losing deals before a closer ever gets on the phone.",
    "url": "https://www.instagram.com/reel/Dfm3JXZnHEv/"
   },
   {
    "x": 0.7,
    "views": 3944,
    "date": "7 Dec 26",
    "topic": "Identity and beliefs",
    "fmt": "Principle",
    "line": "Your standards quietly drop to whatever your environment tolerates.",
    "url": "https://www.instagram.com/reel/DgqIZzJyh9H/"
   },
   {
    "x": 0.7,
    "views": 3089,
    "date": "22 Jul 26",
    "topic": "Setters and back end selling",
    "fmt": "Principle",
    "line": "You're spending thousands to get leads on the calendar and then handing them to a setter who makes your business look am...",
    "url": "https://www.instagram.com/reel/DbGXQ2KEZfo/"
   },
   {
    "x": 0.7,
    "views": 2424,
    "date": "5 Aug 26",
    "topic": "Why JeremyAi",
    "fmt": "Principle",
    "line": "You do not need another assistant telling you your direction looks great.",
    "url": "https://www.instagram.com/reel/DbqoPgGElI-/"
   },
   {
    "x": 0.7,
    "views": 4399,
    "date": "21 Sep 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "You don't need to feel ready to take the next step in your business.",
    "url": "https://www.instagram.com/reel/Ddjpk4WAdBa/"
   },
   {
    "x": 0.7,
    "views": 6502,
    "date": "8 Sep 26",
    "topic": "Meta platform knowledge",
    "fmt": "Principle",
    "line": "If you want honest feedback on your ads, get around advertisers running offers similar to yours.",
    "url": "https://www.instagram.com/reel/DdCEQOFj7EA/"
   },
   {
    "x": 0.7,
    "views": 5876,
    "date": "17 Nov 26",
    "topic": "Scaling ad spend",
    "fmt": "Principle",
    "line": "If you expect your ROAS or cost per lead to stay the same while you scale, you’ll eventually be caught off guard.",
    "url": "https://www.instagram.com/reel/Df2atE0zcI5/"
   },
   {
    "x": 0.7,
    "views": 4454,
    "date": "14 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "You're losing sales on your webinar not because your offer is bad, but because the shift from value to pitch feels force...",
    "url": "https://www.instagram.com/reel/Daxw6V7jNJc/"
   },
   {
    "x": 0.7,
    "views": 5626,
    "date": "10 Nov 26",
    "topic": "Hiring and team",
    "fmt": "Principle",
    "line": "If you feel like you have no good candidates, you'll end up hiring whoever is available and calling that your best optio...",
    "url": "https://www.instagram.com/reel/DfkgB4KgRCy/"
   },
   {
    "x": 0.7,
    "views": 3714,
    "date": "15 Sep 26",
    "topic": "Speed and execution",
    "fmt": "Principle",
    "line": "You get to choose whether change is a slow fade or an instant switch.",
    "url": "https://www.instagram.com/reel/DdUTh4nEg40/"
   },
   {
    "x": 0.6,
    "views": 4556,
    "date": "14 Dec 26",
    "topic": "Messaging to pain",
    "fmt": "Principle",
    "line": "You can find your strongest messaging angle before you spend a dollar on ads.",
    "url": "https://www.instagram.com/reel/Dg8Q4EHhGQ1/"
   },
   {
    "x": 0.6,
    "views": 4280,
    "date": "17 Dec 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Story",
    "line": "Your messaging decides who sees your ads.",
    "url": "https://www.instagram.com/reel/DhD4SkaTvrv/"
   },
   {
    "x": 0.6,
    "views": 5184,
    "date": "19 Nov 26",
    "topic": "Who it is for",
    "fmt": "Principle",
    "line": "Your brand doesn’t have to win over everyone.",
    "url": "https://www.instagram.com/reel/Df7yGUoP7ET/"
   },
   {
    "x": 0.6,
    "views": 2947,
    "date": "15 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Your webinar can have perfect stats all the way through and still fail if you pitch once and walk away.",
    "url": "https://www.instagram.com/reel/Da0f7b7Ddl4/"
   },
   {
    "x": 0.5,
    "views": 4224,
    "date": "30 Jun 26",
    "topic": "Pixel conditioning and targeting",
    "fmt": "Principle",
    "line": "Your pixel is either your best employee or your worst enemy.",
    "url": "https://www.instagram.com/reel/DaNxMCOETAJ/"
   },
   {
    "x": 0.5,
    "views": 2810,
    "date": "14 Jul 26",
    "topic": "Webinar presenting and close",
    "fmt": "Principle",
    "line": "Your audience wants to buy but their brain is screaming every reason not to.",
    "url": "https://www.instagram.com/reel/Dax7NCFEasW/"
   },
   {
    "x": 0.5,
    "views": 3188,
    "date": "15 Dec 26",
    "topic": "Messaging ceiling",
    "fmt": "Principle",
    "line": "Your ads didn't suddenly stop working.",
    "url": "https://www.instagram.com/reel/Dg-n7ECKWLM/"
   },
   {
    "x": 0.4,
    "views": 4030,
    "date": "8 Sep 26",
    "topic": "Hiring and team",
    "fmt": "Principle",
    "line": "If you're paying for time, you'll get time.",
    "url": "https://www.instagram.com/reel/DdCmiGtgbRz/"
   },
   {
    "x": 0.4,
    "views": 3543,
    "date": "30 Jun 26",
    "topic": "Finding the bottleneck",
    "fmt": "Principle",
    "line": "You're staring at your ad dashboard when the bottleneck is somewhere you're not even looking.",
    "url": "https://www.instagram.com/reel/DaOCV8uDzcq/"
   },
   {
    "x": 0.4,
    "views": 3493,
    "date": "7 Jul 26",
    "topic": "Opt ins and applications",
    "fmt": "Principle",
    "line": "You're losing qualified leads between the application and the scheduler and you don't even know it's happening.",
    "url": "https://www.instagram.com/reel/Daf5lt-DWlp/"
   },
   {
    "x": 0.4,
    "views": 4420,
    "date": "24 Jun 26",
    "topic": "Message breadth and niche",
    "fmt": "Principle",
    "line": "You picked a message so narrow that only a fraction of your market responds to it.",
    "url": "https://www.instagram.com/reel/DZ-pCRuDXpw/"
   },
   {
    "x": 0.3,
    "views": 2573,
    "date": "8 Jul 26",
    "topic": "JeremyAi features",
    "fmt": "Principle",
    "line": "You're stuck recycling the same three ad angles because creating new ones takes too long.",
    "url": "https://www.instagram.com/reel/DaioucTjAVb/"
   },
   {
    "x": 0.2,
    "views": 1793,
    "date": "23 Nov 26",
    "topic": "Honesty with numbers",
    "fmt": "Story",
    "line": "You can’t reach your goals if you don’t know exactly where you stand today.",
    "url": "https://www.instagram.com/reel/DgGFN-jBXzL/"
   },
   {
    "x": 0.0,
    "views": 0,
    "date": "3 Dec 26",
    "topic": "Authentic personal brand",
    "fmt": "Principle",
    "line": "If you only copy people in your niche who are already ahead of you, you’ll always stay behind them.",
    "url": "https://www.instagram.com/reel/DgfgnQesMma/"
   }
  ]
 }
];
const CTAS: Bar[] = [
 [
  "\"CLASS\"",
  24,
  33,
  "1.31"
 ],
 [
  "\"SHOW\"",
  15,
  27,
  "0.91"
 ],
 [
  "\"BREAKDOWN\"",
  11,
  27,
  "1.10"
 ],
 [
  "No keyword",
  246,
  22,
  "1.04"
 ],
 [
  "\"AI\"",
  75,
  12,
  "0.90"
 ],
 [
  "\"WEBINAR\"",
  16,
  12,
  "0.80"
 ],
 [
  "\"SCALE\"",
  134,
  12,
  "0.82"
 ],
 [
  "\"ADS\"",
  10,
  10,
  "0.68"
 ],
 [
  "\"CALL\"",
  13,
  8,
  "1.17"
 ],
 [
  "\"SALES\"",
  10,
  0,
  "0.94"
 ]
];
const TOP: Post[] = [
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
];

function Wrap({ children }: { children: React.ReactNode }) {
  return (
    <section className="py-14 md:py-16">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">{children}</div>
    </section>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4">{children}</p>;
}

function H2({ children, className = 'mb-8' }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`font-display text-3xl md:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08] ${className}`}>{children}</h2>;
}

function P({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-zinc-400 text-[1rem] leading-relaxed ${className}`}>{children}</p>;
}

/* One bar: share of posts above 2 x. The thin line is the share across all posts. */
function BarRow({ b, strong = false }: { b: Bar; strong?: boolean }) {
  const [label, n, pct, med] = b;
  const above = pct >= BASE;
  return (
    <div className="py-3">
      <div className="flex items-baseline justify-between gap-4 mb-1.5">
        <span className={`leading-snug ${strong ? 'text-white font-semibold' : 'text-zinc-200'}`}>{label}</span>
        <span className="text-xs text-zinc-500 whitespace-nowrap">{n} posts - {med}x median</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative flex-1 h-2.5 rounded-full bg-white/[0.06]">
          <div className={`absolute inset-y-0 left-0 rounded-full ${above ? 'bg-blue-500' : 'bg-zinc-600'}`} style={{ width: `${Math.max(pct, 1)}%` }} />
          <div className="absolute -top-1 -bottom-1 w-px bg-zinc-300/70" style={{ left: `${BASE}%` }} />
        </div>
        <span className={`font-display text-lg font-extrabold w-14 text-right ${above ? 'text-white' : 'text-zinc-500'}`}>{pct}%</span>
      </div>
    </div>
  );
}

function Bars({ bars }: { bars: Bar[] }) {
  return (
    <div className="divide-y divide-white/5">
      {bars.map((b) => <BarRow key={b[0]} b={b} />)}
    </div>
  );
}

function Legend() {
  return (
    <p className="text-sm text-zinc-500 mb-8">
      Bar = share of posts above 2 x. The thin line is {BASE}%, the share across all {TOTAL} posts.
    </p>
  );
}

function PostRow({ p, showTopic }: { p: Post; showTopic: boolean }) {
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.03] transition-colors">
      <span className={`font-display text-lg font-extrabold w-16 flex-shrink-0 ${p.x < 2 ? 'text-zinc-600' : 'text-white'}`}>{p.x.toFixed(1)}x</span>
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

/* A group: its bar, then posts that open on click. */
function GroupBlock({ g, showTopic = true }: { g: Group; showTopic?: boolean }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="py-6">
      <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{g.title}</h3>
      {g.what && <P className="mt-1">{g.what}</P>}
      <BarRow b={['Share above 2 x', g.bar[1], g.bar[2], g.bar[3]]} />
      <button type="button" onClick={() => setOpen(!open)} className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300">
        {open ? 'Hide posts' : `Show the ${g.posts.length} posts`}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="mt-4 divide-y divide-white/5 rounded-2xl border border-white/10">
          {g.posts.map((p) => <PostRow key={p.url} p={p} showTopic={showTopic} />)}
        </div>
      )}
    </div>
  );
}

const TABS = [
  { id: 'summary', label: 'Summary' },
  { id: 'themes', label: 'Outlier themes' },
  { id: 'topics', label: 'Topics' },
  { id: 'openers', label: 'Openers and calls to action' },
  { id: 'top', label: 'Posts above 3 x' },
];

export default function JeremyData() {
  const ids = TABS.map((t) => t.id);
  const fromHash = () => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return ids.includes(h) ? h : 'summary';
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
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.08] mb-6">Your data.</h1>
          </div>
        </section>

        <div className="border-y border-zinc-800">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-5 pb-4 -mb-10">
            <Tabs tabs={TABS} active={tab} onChange={change} />
          </div>
        </div>

        {tab === 'summary' && (
          <Wrap>
            <Kicker>Summary</Kicker>
            <H2 className="mb-4">What separates the outliers.</H2>
            <Legend />
            <div className="space-y-14">
              {SUMMARY.map((f, i) => (
                <div key={f.title}>
                  <p className="text-sm font-semibold text-zinc-500 mb-2">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="font-display text-xl md:text-2xl font-extrabold text-white mb-2">{f.title}</h3>
                  <P className="mb-3">{f.note}</P>
                  <Bars bars={f.bars} />
                </div>
              ))}
            </div>
          </Wrap>
        )}

        {tab === 'themes' && (
          <Wrap>
            <Kicker>Outlier themes</Kicker>
            <H2 className="mb-4">Themes of the 103 posts above 2 x.</H2>
            <P className="mb-2">Each post sits in one theme, read from its caption. Count = posts above 2 x in that theme.</P>
            <div className="divide-y divide-white/5 mt-6">
              {THEMES.map((g) => (
                <ThemeBlock key={g.title} g={g} />
              ))}
            </div>
          </Wrap>
        )}

        {tab === 'topics' && (
          <>
            <Wrap>
              <Kicker>Topics</Kicker>
              <H2 className="mb-4">All {TOTAL} posts by topic.</H2>
              <Legend />
              <Bars bars={TOPICS.map((g) => g.bar)} />
            </Wrap>
            <div className="gradient-line" />
            <Wrap>
              <Kicker>Subtopics</Kicker>
              <H2 className="mb-4">Subtopics with 5 or more posts.</H2>
              <Legend />
              <Bars bars={SUBS} />
            </Wrap>
            <div className="gradient-line" />
            <Wrap>
              <Kicker>Posts by topic</Kicker>
              <H2 className="mb-6">Every post, by topic.</H2>
              <div className="divide-y divide-white/5">
                {TOPICS.map((g) => <GroupBlock key={g.title} g={g} />)}
              </div>
            </Wrap>
          </>
        )}

        {tab === 'openers' && (
          <>
            <Wrap>
              <Kicker>Openers</Kicker>
              <H2 className="mb-4">The first line of the caption.</H2>
              <P className="mb-2">One post can sit in more than one row.</P>
              <Legend />
              <div className="divide-y divide-white/5">
                {OPENERS.map((g) => <GroupBlock key={g.title} g={g} />)}
              </div>
            </Wrap>
            <div className="gradient-line" />
            <Wrap>
              <Kicker>Calls to action</Kicker>
              <H2 className="mb-4">Comment keywords used 10 or more times.</H2>
              <Legend />
              <Bars bars={CTAS} />
            </Wrap>
          </>
        )}

        {tab === 'top' && (
          <Wrap>
            <Kicker>Reels</Kicker>
            <H2 className="mb-10">Posts above 3 x.</H2>
            <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
              {TOP.map((p) => <PostRow key={p.url} p={p} showTopic />)}
            </div>
          </Wrap>
        )}

        <Footer />
      </div>
    </PasswordGate>
  );
}

/* Theme: count of outliers instead of a hit rate, since themes were read on outliers only. */
function ThemeBlock({ g }: { g: Group }) {
  const [open, setOpen] = React.useState(false);
  const max = THEMES[0]?.posts.length || 1;
  const n = g.posts.length;
  const three = g.posts.filter((p) => p.x >= 3).length;
  return (
    <div className="py-6">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{g.title}</h3>
        <span className="text-xs text-zinc-500 whitespace-nowrap">{three} above 3 x</span>
      </div>
      {g.what && <P className="mt-1">{g.what}</P>}
      <div className="flex items-center gap-3 mt-3">
        <div className="relative flex-1 h-2.5 rounded-full bg-white/[0.06]">
          <div className="absolute inset-y-0 left-0 rounded-full bg-blue-500" style={{ width: `${(n / max) * 100}%` }} />
        </div>
        <span className="font-display text-lg font-extrabold w-14 text-right text-white">{n}</span>
      </div>
      <button type="button" onClick={() => setOpen(!open)} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300">
        {open ? 'Hide posts' : `Show the ${n} posts`}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="mt-4 divide-y divide-white/5 rounded-2xl border border-white/10">
          {g.posts.map((p) => <PostRow key={p.url} p={p} showTopic />)}
        </div>
      )}
    </div>
  );
}
