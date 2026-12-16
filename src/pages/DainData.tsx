import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Tabs } from '../components/undeniable/Bits';
import PasswordGate from '../components/PasswordGate';

/* Dain Walker (@dainwalker). Content data page, same shape as the /tom "Your data" tab.
   Sean, 16 Dec 2026: own URL so /dain (Rivyl Operator Intensive proposal) stays untouched.
   Same gate as /dain (storageKey dain-unlocked), so one password opens both.
   Source: Sandcastles, 195 Instagram posts, 16 Dec 2024 to 4 Nov 2026. 24 months because
   he posted 53 times in the last 12. Each post is measured against the median of his
   previous 30 posts. Built from ~/Desktop/Bottleneck Analysis/builder/dain_tsx.py. */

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
  "count": 7,
  "posts": [
   {
    "x": 181.2,
    "views": 2848767,
    "date": "30 Oct 26",
    "topic": "Brand stories and famous brands",
    "fmt": "Podcast clip",
    "line": "You don’t need a Super Bowl budget.",
    "url": "https://www.instagram.com/reel/DfHHlRCPyt8/"
   },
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
   },
   {
    "x": 11.2,
    "views": 263780,
    "date": "4 Sep 26",
    "topic": "Failure and the long game",
    "fmt": "Podcast clip",
    "line": "Are you actually built for entrepreneurship, or do you just like the founder title?",
    "url": "https://www.instagram.com/reel/Dc22u36Pibx/"
   },
   {
    "x": 11.0,
    "views": 109010,
    "date": "28 Nov 25",
    "topic": "Elite performance and the impossible",
    "fmt": "Podcast clip",
    "line": "Mitchie Brusco is one of the most accomplished skateboarders in history, known for redefining what’s possible on a vert ...",
    "url": "https://www.instagram.com/reel/DRlm6U2j-hC/"
   },
   {
    "x": 10.5,
    "views": 173337,
    "date": "3 Apr 26",
    "topic": "Founder psychology",
    "fmt": "Podcast clip",
    "line": "In this episode, we sit down with Calvin Coyles to decode the inner psychology of elite founders.",
    "url": "https://www.instagram.com/reel/DWp-HN8j1Wn/"
   },
   {
    "x": 10.1,
    "views": 112277,
    "date": "30 Jan 26",
    "topic": "Founder led content",
    "fmt": "Podcast clip",
    "line": "In this episode, we sit down with Dan Martell and Taki Moore to dismantle the old playbook of corporate marketing.",
    "url": "https://www.instagram.com/reel/DUHuGbAD9pm/"
   }
  ]
 },
 {
  "label": "5 x above baseline",
  "action": "Repurpose second",
  "count": 11,
  "posts": [
   {
    "x": 7.7,
    "views": 88411,
    "date": "6 Feb 26",
    "topic": "Founder led content",
    "fmt": "Podcast clip",
    "line": "In this episode, we sit down with Sam Gaudet, the Creative Director and “Architect” behind Dan Martell’s media empire.",
    "url": "https://www.instagram.com/reel/DUZyxA4jwH4/"
   },
   {
    "x": 7.4,
    "views": 85321,
    "date": "27 Feb 26",
    "topic": "Operator growth playbooks",
    "fmt": "Podcast clip",
    "line": "In this episode, we sit down with Nathan Chan, the CEO of Foundr, to deconstruct the exact frameworks he has extracted f...",
    "url": "https://www.instagram.com/reel/DVP1KYcD5P8/"
   },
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
   },
   {
    "x": 5.0,
    "views": 89451,
    "date": "17 Apr 26",
    "topic": "Turnarounds and near collapse",
    "fmt": "Podcast clip",
    "line": "In this episode, we sit down with Josh Sparks, former CEO of Thom Browne New York, advisor for Deus Ex Machina, and ex-m...",
    "url": "https://www.instagram.com/reel/DXOTf7GD2j5/"
   }
  ]
 },
 {
  "label": "3 x above baseline",
  "action": "Repurpose third",
  "count": 15,
  "posts": [
   {
    "x": 4.7,
    "views": 94255,
    "date": "15 May 26",
    "topic": "Turnarounds and near collapse",
    "fmt": "Podcast clip",
    "line": "Why your obsessive work ethic is destroying your company’s growth.",
    "url": "https://www.instagram.com/reel/DYWep9YPEd4/"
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
    "x": 3.8,
    "views": 32200,
    "date": "10 Oct 25",
    "topic": "Operator growth playbooks",
    "fmt": "Podcast clip",
    "line": "How I Made $3.5 Million On LinkedIn Without Going Viral with Matthew Lakajev Stream Now on Youtube, Spotify & Apple Podc...",
    "url": "https://www.instagram.com/reel/DPnXdr9CZhc/"
   },
   {
    "x": 3.8,
    "views": 38486,
    "date": "20 Jun 25",
    "topic": "Built from nothing",
    "fmt": "Podcast clip",
    "line": "Jaryd Terkelsen is the co-founder of Beforeyouspeak Coffee, one of Australia’s fastest-growing performance coffee brands...",
    "url": "https://www.instagram.com/reel/DLG1aVtTw7w/"
   },
   {
    "x": 3.8,
    "views": 47349,
    "date": "13 Mar 26",
    "topic": "SEO, AI and search",
    "fmt": "Podcast clip",
    "line": "In this episode, we sit down with Harry Sanders, Founder of StudioHawk, to deconstruct where the internet is heading and...",
    "url": "https://www.instagram.com/reel/DV0X-1jD_Tk/"
   },
   {
    "x": 3.7,
    "views": 50961,
    "date": "20 Mar 26",
    "topic": "Turnarounds and near collapse",
    "fmt": "Podcast clip",
    "line": "In this episode, we sit down with Michael Breckler, CEO of Betts Shoes, to deconstruct the reality of turning around a r...",
    "url": "https://www.instagram.com/reel/DWGEEbDD6Xr/"
   },
   {
    "x": 3.7,
    "views": 54380,
    "date": "27 Mar 26",
    "topic": "Organic content over ads",
    "fmt": "Solo",
    "line": "Most founders are still playing a game that stopped working years ago.",
    "url": "https://www.instagram.com/reel/DWYL98Aj2gf/"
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
    "x": 3.5,
    "views": 28582,
    "date": "26 Sep 25",
    "topic": "Design and creative",
    "fmt": "Podcast clip",
    "line": "How To Get Your Dream Clients and Career From A Sketchbook with @sindysinn Sindy Sinn is an illustrator and designer who...",
    "url": "https://www.instagram.com/reel/DPDfr1EiQeC/"
   },
   {
    "x": 3.4,
    "views": 104664,
    "date": "11 Jul 26",
    "topic": "Built from nothing",
    "fmt": "Podcast clip",
    "line": "He arrived in Australia with nothing, slept under a tree, and survived on one meal a day.",
    "url": "https://www.instagram.com/reel/DapHu9LvPgK/"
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
    "x": 3.3,
    "views": 51679,
    "date": "27 Oct 26",
    "topic": "Skill over followers",
    "fmt": "Podcast clip",
    "line": "Followers aren’t expertise.",
    "url": "https://www.instagram.com/reel/De_JsXZPmel/"
   }
  ]
 }
];

const TOPICS: [string, number, string][] = [
 [
  "Turnarounds, near collapse and doing the impossible",
  8,
  "88%"
 ],
 [
  "Built from nothing",
  8,
  "38%"
 ],
 [
  "Founder led content",
  3,
  "67%"
 ],
 [
  "Operator growth playbooks",
  12,
  "33%"
 ],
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
  "What a brand is, and famous brand stories",
  21,
  "24%"
 ]
];

const TOPIC_POSTS: Record<string, Post[]> = {
 "Turnarounds, near collapse and doing the impossible": [
  {
   "x": 11.2,
   "views": 263780,
   "date": "4 Sep 26",
   "topic": "Turnarounds, near collapse and doing the impossible",
   "fmt": "Podcast clip",
   "line": "Are you actually built for entrepreneurship, or do you just like the founder title?",
   "url": "https://www.instagram.com/reel/Dc22u36Pibx/"
  },
  {
   "x": 11.0,
   "views": 109010,
   "date": "28 Nov 25",
   "topic": "Turnarounds, near collapse and doing the impossible",
   "fmt": "Podcast clip",
   "line": "Mitchie Brusco is one of the most accomplished skateboarders in history, known for redefining what’s possible on a vert ...",
   "url": "https://www.instagram.com/reel/DRlm6U2j-hC/"
  },
  {
   "x": 5.0,
   "views": 89451,
   "date": "17 Apr 26",
   "topic": "Turnarounds, near collapse and doing the impossible",
   "fmt": "Podcast clip",
   "line": "In this episode, we sit down with Josh Sparks, former CEO of Thom Browne New York, advisor for Deus Ex Machina, and ex-m...",
   "url": "https://www.instagram.com/reel/DXOTf7GD2j5/"
  },
  {
   "x": 4.7,
   "views": 94255,
   "date": "15 May 26",
   "topic": "Turnarounds, near collapse and doing the impossible",
   "fmt": "Podcast clip",
   "line": "Why your obsessive work ethic is destroying your company’s growth.",
   "url": "https://www.instagram.com/reel/DYWep9YPEd4/"
  },
  {
   "x": 3.7,
   "views": 50961,
   "date": "20 Mar 26",
   "topic": "Turnarounds, near collapse and doing the impossible",
   "fmt": "Podcast clip",
   "line": "In this episode, we sit down with Michael Breckler, CEO of Betts Shoes, to deconstruct the reality of turning around a r...",
   "url": "https://www.instagram.com/reel/DWGEEbDD6Xr/"
  },
  {
   "x": 2.8,
   "views": 28830,
   "date": "19 Dec 25",
   "topic": "Turnarounds, near collapse and doing the impossible",
   "fmt": "Podcast clip",
   "line": "Spencer Frost is a filmmaker and creative director known for producing documentary projects in extreme and unconventiona...",
   "url": "https://www.instagram.com/reel/DSblUcPD8SN/"
  },
  {
   "x": 2.8,
   "views": 80070,
   "date": "3 Jul 26",
   "topic": "Turnarounds, near collapse and doing the impossible",
   "fmt": "Podcast clip",
   "line": "Stuck following the rules, or ready to achieve the impossible?",
   "url": "https://www.instagram.com/reel/DaUtoiWPs93/"
  },
  {
   "x": 1.5,
   "views": 33474,
   "date": "12 Jun 26",
   "topic": "Turnarounds, near collapse and doing the impossible",
   "fmt": "Podcast clip",
   "line": "How did a $30 motocross logo turn into a $150 million global fitness empire?",
   "url": "https://www.instagram.com/reel/DZeqDH3vv1N/"
  }
 ],
 "Built from nothing": [
  {
   "x": 3.8,
   "views": 38486,
   "date": "20 Jun 25",
   "topic": "Built from nothing",
   "fmt": "Podcast clip",
   "line": "Jaryd Terkelsen is the co-founder of Beforeyouspeak Coffee, one of Australia’s fastest-growing performance coffee brands...",
   "url": "https://www.instagram.com/reel/DLG1aVtTw7w/"
  },
  {
   "x": 3.4,
   "views": 104664,
   "date": "11 Jul 26",
   "topic": "Built from nothing",
   "fmt": "Podcast clip",
   "line": "He arrived in Australia with nothing, slept under a tree, and survived on one meal a day.",
   "url": "https://www.instagram.com/reel/DapHu9LvPgK/"
  },
  {
   "x": 2.3,
   "views": 85862,
   "date": "31 Jul 26",
   "topic": "Built from nothing",
   "fmt": "Podcast clip",
   "line": "We sit down with @mikechris, co-founder of Australia’s largest independent music and events company @untitledgroupau .",
   "url": "https://www.instagram.com/reel/Dbcp4_TP4Eg/"
  },
  {
   "x": 1.7,
   "views": 52728,
   "date": "17 Jul 26",
   "topic": "Built from nothing",
   "fmt": "Podcast clip",
   "line": "@thelazyceo realised climbing the corporate ladder was a life she didn't want.",
   "url": "https://www.instagram.com/reel/Da45X0SPft2/"
  },
  {
   "x": 1.4,
   "views": 14804,
   "date": "27 Jun 25",
   "topic": "Built from nothing",
   "fmt": "Podcast clip",
   "line": "Bonnie Gillies is a seasoned beauty professional with over two decades of experience spanning fashion, film, and digital...",
   "url": "https://www.instagram.com/reel/DLYiP41zlwa/"
  },
  {
   "x": 1.4,
   "views": 11151,
   "date": "5 Sep 25",
   "topic": "Built from nothing",
   "fmt": "Podcast clip",
   "line": "A Founder Blueprint For A Better Life with @vince_lebon Vince Lebon is the founder and creative mind behind Rollie Natio...",
   "url": "https://www.instagram.com/reel/DONhFjjEmZE/"
  },
  {
   "x": 1.2,
   "views": 12166,
   "date": "6 Jun 25",
   "topic": "Built from nothing",
   "fmt": "Podcast clip",
   "line": "Steve Chapman is a serial entrepreneur and co-founder of Shine and Hyro, two game-changing beverage brands shaking up th...",
   "url": "https://www.instagram.com/reel/DKihTf4zS7p/"
  },
  {
   "x": 0.6,
   "views": 16453,
   "date": "30 May 26",
   "topic": "Built from nothing",
   "fmt": "Podcast clip",
   "line": "Stop pretending to be the perfect CEO.",
   "url": "https://www.instagram.com/reel/DY8gj9KvYoe/"
  }
 ],
 "Founder led content": [
  {
   "x": 10.1,
   "views": 112277,
   "date": "30 Jan 26",
   "topic": "Founder led content",
   "fmt": "Podcast clip",
   "line": "In this episode, we sit down with Dan Martell and Taki Moore to dismantle the old playbook of corporate marketing.",
   "url": "https://www.instagram.com/reel/DUHuGbAD9pm/"
  },
  {
   "x": 7.7,
   "views": 88411,
   "date": "6 Feb 26",
   "topic": "Founder led content",
   "fmt": "Podcast clip",
   "line": "In this episode, we sit down with Sam Gaudet, the Creative Director and “Architect” behind Dan Martell’s media empire.",
   "url": "https://www.instagram.com/reel/DUZyxA4jwH4/"
  },
  {
   "x": 1.0,
   "views": 23276,
   "date": "22 May 26",
   "topic": "Founder led content",
   "fmt": "Podcast clip",
   "line": "Stop losing B2B sales to outdated LinkedIn advice and generic content marketing.",
   "url": "https://www.instagram.com/reel/DYoYwLKvpFl/"
  }
 ],
 "Operator growth playbooks": [
  {
   "x": 7.4,
   "views": 85321,
   "date": "27 Feb 26",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "In this episode, we sit down with Nathan Chan, the CEO of Foundr, to deconstruct the exact frameworks he has extracted f...",
   "url": "https://www.instagram.com/reel/DVP1KYcD5P8/"
  },
  {
   "x": 3.8,
   "views": 32200,
   "date": "10 Oct 25",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "How I Made $3.5 Million On LinkedIn Without Going Viral with Matthew Lakajev Stream Now on Youtube, Spotify & Apple Podc...",
   "url": "https://www.instagram.com/reel/DPnXdr9CZhc/"
  },
  {
   "x": 2.9,
   "views": 27705,
   "date": "24 Oct 25",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "Allan Dib is a bestselling author, entrepreneur, and marketing strategist best known for The 1-Page Marketing Plan, one ...",
   "url": "https://www.instagram.com/reel/DQLajy8j4c-/"
  },
  {
   "x": 2.1,
   "views": 92146,
   "date": "7 Aug 26",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "Most founders compete.",
   "url": "https://www.instagram.com/reel/DbuzuyxPLCu/"
  },
  {
   "x": 2.0,
   "views": 15841,
   "date": "12 Sep 25",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "Taki Moore is one of the world’s leading business coaches, trusted by entrepreneurs like Alex Hormozi, Dan Martell, Jay ...",
   "url": "https://www.instagram.com/reel/DOfbsrtkta1/"
  },
  {
   "x": 1.8,
   "views": 19583,
   "date": "23 Jan 26",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "James Smith is one of the internet’s most unapologetic voices on fitness and modern culture.",
   "url": "https://www.instagram.com/reel/DT1zKHwiZXI/"
  },
  {
   "x": 1.7,
   "views": 13897,
   "date": "3 Oct 25",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "The Marketing Mindset That Built A Billion Dollar Company with Omer Shai Omer Shai is the Chief Marketing Officer of Wix...",
   "url": "https://www.instagram.com/reel/DPVWOf3Cchw/"
  },
  {
   "x": 1.3,
   "views": 19826,
   "date": "4 Nov 26",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "Advertising is less than 7% of marketing.",
   "url": "https://www.instagram.com/reel/DfURS52PsPV/"
  },
  {
   "x": 1.0,
   "views": 38104,
   "date": "14 Aug 26",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "How do you survive a hostile boardroom pitch?",
   "url": "https://www.instagram.com/reel/DcAu-wdvWpa/"
  },
  {
   "x": 0.7,
   "views": 17563,
   "date": "5 Jun 26",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "Engagement rates have absolutely zero correlation to actual sales.",
   "url": "https://www.instagram.com/reel/DZMoJ3Ivf0i/"
  },
  {
   "x": 0.6,
   "views": 6963,
   "date": "18 Jul 25",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "Richmond Dinh, the creator of the ‘Tiny Challenges’ method and founder of a multi-seven-figure coaching business, shares...",
   "url": "https://www.instagram.com/reel/DMOo54hzeWq/"
  },
  {
   "x": 0.6,
   "views": 6352,
   "date": "4 Jul 25",
   "topic": "Operator growth playbooks",
   "fmt": "Podcast clip",
   "line": "David Parsons is an award-winning expert in customer loyalty and the CEO of Ellipsis, a consultancy helping global brand...",
   "url": "https://www.instagram.com/reel/DLq6sUDTJgQ/"
  }
 ],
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
   "x": 1.6,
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
   "x": 2.3,
   "views": 24977,
   "date": "26 Jun 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "When scaling your business, you need laser focus.",
   "url": "https://www.instagram.com/reel/DLW5jt0zSa8/"
  },
  {
   "x": 1.6,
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
   "x": 1.2,
   "views": 9857,
   "date": "2 Aug 25",
   "topic": "Differentiation and standing out",
   "fmt": "Solo",
   "line": "The biggest breakthroughs don’t come from looking at what exists.",
   "url": "https://www.instagram.com/reel/DM2Q_2qztHC/"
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
 "What a brand is, and famous brand stories": [
  {
   "x": 181.2,
   "views": 2848767,
   "date": "30 Oct 26",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Podcast clip",
   "line": "You don’t need a Super Bowl budget.",
   "url": "https://www.instagram.com/reel/DfHHlRCPyt8/"
  },
  {
   "x": 29.9,
   "views": 343297,
   "date": "18 Apr 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Branding, marketing, and sales aren’t just separate departments—they’re symbiotic.",
   "url": "https://www.instagram.com/reel/DIlJgm_zH_Y/"
  },
  {
   "x": 4.6,
   "views": 101756,
   "date": "17 Jan 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Your brand is a complex system of layers that must be considered and carefully crafted.",
   "url": "https://www.instagram.com/reel/DE61MCyz6oR/"
  },
  {
   "x": 4.2,
   "views": 41132,
   "date": "3 Jun 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "My thoughts, what do you think?",
   "url": "https://www.instagram.com/reel/DKcF8y5ziV5/"
  },
  {
   "x": 2.8,
   "views": 32192,
   "date": "27 Apr 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Let’s rip up the rulebook.",
   "url": "https://www.instagram.com/reel/DI8Nt3XzDsY/"
  },
  {
   "x": 1.7,
   "views": 17382,
   "date": "19 Jun 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Your ad talks about the product.",
   "url": "https://www.instagram.com/reel/DLEyzYNzhop/"
  },
  {
   "x": 1.7,
   "views": 13286,
   "date": "1 Sep 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Have you noticed how performance marketing results have leaped off a cliff?",
   "url": "https://www.instagram.com/reel/DODhrrXktJj/"
  },
  {
   "x": 1.1,
   "views": 12185,
   "date": "22 Apr 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "You think branding is all about aesthetics?",
   "url": "https://www.instagram.com/reel/DIvjpf3TFj0/"
  },
  {
   "x": 1.1,
   "views": 10511,
   "date": "11 Jun 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "As business owners it should be your goal to build something people want to be part of.",
   "url": "https://www.instagram.com/reel/DKwMZvTuMhH/"
  },
  {
   "x": 1.0,
   "views": 11105,
   "date": "6 May 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "A crucial branding lesson from Gymshark: brands can’t be everything to everyone.",
   "url": "https://www.instagram.com/reel/DJTY23VT9HN/"
  },
  {
   "x": 1.0,
   "views": 8393,
   "date": "20 Oct 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Your brand design & identity systems walk into the room before anything else, what you say in your messaging is importan...",
   "url": "https://www.instagram.com/reel/DQB9rckEgKM/"
  },
  {
   "x": 1.0,
   "views": 10305,
   "date": "19 May 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "If your business is crossing the $1M mark, you’ve probably noticed: the game changes.",
   "url": "https://www.instagram.com/reel/DJ03TTDTrkf/"
  },
  {
   "x": 0.9,
   "views": 14812,
   "date": "2 Nov 26",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Podcast clip",
   "line": "@omega didn’t pay for this placement.",
   "url": "https://www.instagram.com/reel/DfO7hl9vRxO/"
  },
  {
   "x": 0.9,
   "views": 11216,
   "date": "7 Apr 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Where is branding even going?",
   "url": "https://www.instagram.com/reel/DIJORyTTqrU/"
  },
  {
   "x": 0.9,
   "views": 15139,
   "date": "13 Mar 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Want to create a brand that people love?",
   "url": "https://www.instagram.com/reel/DHIsMfXT0h1/"
  },
  {
   "x": 0.9,
   "views": 7098,
   "date": "8 Sep 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Branding isn’t about logos.",
   "url": "https://www.instagram.com/reel/DOVsthmEqQm/"
  },
  {
   "x": 0.8,
   "views": 9326,
   "date": "5 May 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "At its heart, branding taps into our innate human desire for tribalism – the need to belong and identify with a group.",
   "url": "https://www.instagram.com/reel/DJRs1-Pzuw6/"
  },
  {
   "x": 0.7,
   "views": 7562,
   "date": "7 Jul 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Most people confuse branding, marketing, and advertising.",
   "url": "https://www.instagram.com/reel/DLzEJU8TWUR/"
  },
  {
   "x": 0.6,
   "views": 7243,
   "date": "15 Jul 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "Build all three Craft a solid fundamental strategy Execute it with clear communication Wrap it in a beautiful visual ide...",
   "url": "https://www.instagram.com/reel/DMISbPLz8sD/"
  },
  {
   "x": 0.6,
   "views": 6150,
   "date": "14 May 25",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "What happens when you Frankenstein luxury with the streets?",
   "url": "https://www.instagram.com/reel/DJn_TmRzi7w/"
  },
  {
   "x": 0.3,
   "views": 12132,
   "date": "2 Sep 26",
   "topic": "What a brand is, and famous brand stories",
   "fmt": "Solo",
   "line": "I’ve worked with thousands of brands over almost a decade and almost every company has the same “values” what are your t...",
   "url": "https://www.instagram.com/reel/Dcx4QEONPQQ/"
  }
 ]
};

/* [format, posts, median x, share above 2 x, total views] */
const FORMATS: [string, number, string, string, number][] = [
 [
  "Podcast clip",
  55,
  "1.69",
  "40%",
  5130644
 ],
 [
  "Solo",
  124,
  "0.92",
  "17%",
  3095785
 ],
 [
  "Personal and promo",
  16,
  "0.55",
  "6%",
  168909
 ]
];
const FORMATS_YEAR: [string, number, string, string, number][] = [
 [
  "Podcast clip, 2026",
  34,
  "1.87",
  "47%",
  4714240
 ],
 [
  "Podcast clip, 2025",
  21,
  "1.39",
  "29%",
  416404
 ],
 [
  "Solo, 2025",
  116,
  "0.94",
  "17%",
  2948279
 ],
 [
  "Personal and promo, 2025",
  6,
  "0.80",
  "0%",
  60618
 ],
 [
  "Solo, 2026",
  8,
  "0.48",
  "12%",
  147506
 ],
 [
  "Personal and promo, 2026",
  10,
  "0.31",
  "10%",
  108291
 ]
];

const TABS = [
  { id: 'data', label: 'Your data' },
  { id: 'topics', label: 'By topic' },
  { id: 'format', label: 'By format' },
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

function FormatTable({ rows }: { rows: [string, number, string, string, number][] }) {
  return (
    <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
      {rows.map(([f, n, m, h, t]) => (
        <div key={f} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 px-5 py-4">
          <span className="font-display text-lg font-extrabold text-white w-20 flex-shrink-0">{m}x</span>
          <span className="flex-1 min-w-[10rem] text-zinc-200">{f}</span>
          <span className="text-xs text-zinc-500">
            {n} posts - {h} above 2 x - {t.toLocaleString('en-AU')} views
          </span>
        </div>
      ))}
    </div>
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
              195 Instagram posts, 16 Dec 2024 to 4 Nov 2026. Each post is measured against your 30 posts before it, so a quiet month or a big month doesn't skew it.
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

        {tab === 'format' && (
          <Wrap>
            <Kicker>By format</Kicker>
            <H2 className="mb-4">Podcast clips vs solo.</H2>
            <P className="mb-10 text-zinc-500 text-sm">The number on the left is the median post against your baseline. 1.00x is a normal post.</P>
            <FormatTable rows={FORMATS} />
            <h3 className="font-display text-xl md:text-2xl font-extrabold text-white mt-12 mb-4">By year</h3>
            <FormatTable rows={FORMATS_YEAR} />
          </Wrap>
        )}

        <Footer />
      </div>
    </PasswordGate>
  );
}
