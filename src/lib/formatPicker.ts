/*
  The format picker's data. Everything here is moved word for word from Sean's pages, nothing
  written new, except where marked MINE.

  - Jobs, formats, "Filmed from" lines, examples: contentengine.live, Short form > "How to select
    formats" (Notion bf30b2eb-6dfb-8307-bd03-81c5f7ac94a6), step 2 table and step 4 gallery.
  - Rules (how many formats, capture first, the three checks, review): the same page, steps 1, 3, 5, 6.
  - The four questions: the Content Workbook (brand-day workbooks/content.html, the CVAQ slide).
  - The bottleneck table: Playbook 10, "How to turn your brand day into your first 30 posts", step 3.
  - "Add more formats only when ...": Short Form Operating System.

  Testimonials is left out of the line up: its page says it "Goes to ads and the sales page,
  never the feed."
*/

export type JobId = 'attention' | 'alignment' | 'authorship' | 'achievability';
export type SourceId =
  | 'podcast' | 'longform' | 'events' | 'news' | 'walks' | 'camera'
  | 'sessions' | 'calls' | 'dms' | 'audits' | 'client';

export interface Job { id: JobId; name: string; type: string; says: string }

export const JOBS: Job[] = [
  { id: 'attention', name: 'Attention', type: 'Story', says: 'Stop our ICP' },
  { id: 'alignment', name: 'Alignment', type: 'Belief', says: "That's like me" },
  { id: 'authorship', name: 'Authorship', type: 'Teach', says: "I didn't know that" },
  { id: 'achievability', name: 'Achievability', type: 'Show', says: 'That could work for me' },
];

export interface Format {
  name: string;
  job: JobId;
  mode: 'Capture' | 'Create';
  what: string;
  filmedFrom: string;
  /** A Capture format runs when one of these happens in their week. */
  fedBy?: SourceId[];
  /** A Create format that also needs one of these (Client breakdown needs a client result). */
  needs?: SourceId[];
  example?: { title: string; url: string; img?: string; who: string };
}

// Page order inside each job, Capture first, as the gallery has them.
export const FORMATS: Format[] = [
  { name: 'Event clips', job: 'attention', mode: 'Capture', what: 'Clips from the stage and room at each event.', filmedFrom: "every stage you're on, and every event you host or go to.", fedBy: ['events'],
    example: { title: 'Your expertise is worth more as content than it is as labor', url: 'https://www.instagram.com/p/DTfvCh7j06v/', img: '/lm/format-picker/event-clips.jpg', who: '43,309 views - @sharransrivatsaa' } },
  { name: 'Clipped moments', job: 'attention', mode: 'Capture', what: 'Clips from a podcast, a long form video, an event stage, or a moment caught as it happens.', filmedFrom: 'every podcast, long form video and event stage, and the moments caught as they happen.', fedBy: ['podcast', 'longform', 'events'],
    example: { title: 'Make it so people can say no', url: 'https://www.instagram.com/p/De78f1oh0DC/', img: '/lm/format-picker/clipped-moments.jpg', who: '5,479 views - @tomnoske' } },
  { name: 'Report / React', job: 'attention', mode: 'Capture', what: "React live to something people are already interested in, or break down what's happening.", filmedFrom: "this week's news, posts and comments in your space, or a mystery shop.", fedBy: ['news'],
    example: { title: 'How Endota spas actually makes money', url: 'https://www.instagram.com/reel/DYLo3FOge5b/', img: 'https://storage.googleapis.com/prod-sandcastles-thumbnails/cbcfa193-c2da-4692-9443-fdd6d7cc973a.jpg', who: '555,065 views - @jaywrightofficial' } },
  { name: 'Signature series', job: 'attention', mode: 'Create', what: 'A named repeating series: same name, same opening, same structure every episode, a new subject each time.', filmedFrom: 'one episode slot on every media day.',
    example: { title: 'Lesson 17 of 30: when do you walk away from a friend?', url: 'https://www.instagram.com/reel/DDrwl5ix3a0/', img: 'https://storage.googleapis.com/prod-sandcastles-thumbnails/91c564c3-9d0d-4abb-9e4f-ccdd8c59e4ad.jpg', who: '9,098,506 views - @chloe.shih' } },
  { name: 'Outcome breakdown', job: 'attention', mode: 'Create', what: 'The dream outcome the buyer wants, broken into the steps behind it.', filmedFrom: "a result: a known person's, your own, or a client's.",
    example: { title: 'Claude edited this video for me completely', url: 'https://www.instagram.com/p/DehbdDYssBE/', img: 'https://storage.googleapis.com/prod-sandcastles-thumbnails/915c926c-a27b-4f91-9581-ed1824361084.jpg', who: '366,154 views - @justyn.ai' } },

  // MINE: walks and drives feeding Yap. His step 3 list names "walks and drives" as a week
  // moment; Yap's Filmed from is "something that happened this week ... filmed the same day".
  { name: 'Yap', job: 'alignment', mode: 'Capture', what: 'One simple point, said direct to phone or camera, without overthinking.', filmedFrom: 'something that happened this week, a moment or a feeling, filmed the same day.', fedBy: ['walks'],
    example: { title: 'The Rustys of the world are legends, not liabilities', url: 'https://www.instagram.com/reel/De4uh4ztdhD/', img: 'https://storage.googleapis.com/prod-sandcastles-thumbnails/5e0c5d57-a0f6-4a61-9381-c9f246cc5a7b.jpg', who: '147,007 views - @joshhamiltonsworld' } },
  { name: 'Off the cuff', job: 'alignment', mode: 'Capture', what: "Mid conversation, sharing your worldview to align with the audience's beliefs.", filmedFrom: 'the moment someone gets fired up, mid conversation or mid task, with the camera already rolling.', fedBy: ['camera'],
    example: { title: 'A loss is only a loss if it kills you', url: 'https://www.instagram.com/p/DcMhAfnt143/', img: '/lm/format-picker/off-the-cuff.jpg', who: '251,946 views - @greglav' } },
  { name: 'Belief breaker', job: 'alignment', mode: 'Create', what: 'Abolish a belief that holds the viewer back from getting the outcome they desire.', filmedFrom: 'one row of the Belief Map, filmed on the media day.',
    example: { title: 'Ask yourself this one question before you post', url: 'https://www.instagram.com/p/DW6dtMdkXkA/', img: '/lm/format-picker/belief-breaker.jpg', who: '10,732 views - @storybrand' } },
  { name: 'For / against', job: 'alignment', mode: 'Create', what: 'What you stand against (the enemy) and what you stand for.', filmedFrom: 'the for and against in the Brand Bible, filmed on the media day.',
    example: { title: 'Here are some paintings. They are for sale.', url: 'https://www.instagram.com/reel/DbnsQ9px5Tx/', img: '/lm/format-picker/for-against.jpg', who: '308,576 views - @kentyoungstrom' } },

  { name: 'Strategy breakdown', job: 'authorship', mode: 'Capture', what: 'Breaking down a strategy by a big name, a brand, a client or ourselves.', filmedFrom: 'strategy days, whiteboard sessions, and calls where a decision gets explained.', fedBy: ['sessions'],
    example: { title: '6 minute VSL audit for Ralston Select', url: 'https://www.instagram.com/p/DdjUMSGOlcb/', img: 'https://storage.googleapis.com/prod-sandcastles-thumbnails/463813e6-8243-42a5-9fd6-a80eb027c3a9.jpg', who: '5,900 views - @joshhamiltonsworld' } },
  { name: 'Question and answer', job: 'authorship', mode: 'Capture', what: 'A question every buyer wants the answer to. One clip per answer.', filmedFrom: 'questions from DMs, client calls, office hours, events and sales calls.', fedBy: ['dms', 'calls', 'events'],
    example: { title: 'I make 5M per month with a 50% show rate', url: 'https://www.instagram.com/reel/Devm04AkT4N/', img: '/lm/format-picker/question-and-answer.jpg', who: '16,365 views - @daniel_iles' } },
  { name: 'Draw / show', job: 'authorship', mode: 'Create', what: 'Share a model, or draw on screen, a whiteboard, paper or an iPad. A visual to illustrate.', filmedFrom: 'a whiteboard, screen or iPad session on the media day.',
    example: { title: 'Packaging process for @orenmeetsworld', url: 'https://www.instagram.com/p/DfDHTDrPwVw/', img: '/lm/format-picker/draw-show.jpg', who: '8,178 views - @omar.creo' } },
  { name: 'Tutorial / how to', job: 'authorship', mode: 'Create', what: 'One simple problem, one clear takeaway and the exact steps to get it, taught on camera.', filmedFrom: 'a buyer problem, or a question asked twice in a month, filmed on the media day.',
    example: { title: 'How to write a hook so good it is impossible to skip', url: 'https://www.instagram.com/reel/De_5mQ0R8PE/', img: 'https://storage.googleapis.com/prod-sandcastles-thumbnails/3d754638-ffe7-4fad-a4ac-7c41eafc8f52.jpg', who: '283,140 views - @kallawaymarketing' } },

  { name: 'Live breakdowns', job: 'achievability', mode: 'Capture', what: 'Break down something as it happens, with expertise demonstrated live.', filmedFrom: 'an audit, a teardown or a submission, done live.', fedBy: ['audits'],
    example: { title: '$80 a week is not a pricing strategy. It is a burnout strategy.', url: 'https://www.instagram.com/p/DeyLonkjwgB/', img: '/lm/format-picker/live-breakdowns.jpg', who: '4,548 views - @rhyslivingstone' } },
  { name: 'Client interview', job: 'achievability', mode: 'Capture', what: "A client who has the ICP's aspirational outcome, walking through how they got it.", filmedFrom: 'a client who has the result, booked in to talk about it.', fedBy: ['client'],
    example: { title: 'Coaches getting coffee, with Alex and Leila Hormozi', url: 'https://www.instagram.com/tv/B0ZsCuUFmXy/', img: '/lm/format-picker/client-interview.jpg', who: 'IGTV, 2019 - @takimoore' } },
  { name: 'Client breakdown', job: 'achievability', mode: 'Create', what: "A client's result broken down live with numbers, to share how they got it.", filmedFrom: 'a client result, with their written yes to share the numbers.', needs: ['client'],
    example: { title: '$100k profit in one week, off the grand final hype', url: 'https://www.instagram.com/reel/DeGtDdCAxl_/', img: 'https://storage.googleapis.com/prod-sandcastles-thumbnails/c82e26f1-e191-409f-9303-3b4f7d9822f1.jpg', who: '12,333 views - @jaywrightofficial' } },
];

/* What already happens in the week. Labels are his step 3 list ("podcasts, events, client
   sessions, calls, sales calls, walks and drives") plus the Filmed from lines above. */
export const SOURCES: { id: SourceId; label: string }[] = [
  { id: 'podcast', label: 'Podcasts' },
  { id: 'longform', label: 'Long form videos' },
  { id: 'events', label: 'Events, and stages you speak on' },
  { id: 'sessions', label: 'Client sessions, strategy days or whiteboard sessions' },
  { id: 'calls', label: 'Client calls, office hours or sales calls' },
  { id: 'dms', label: 'Questions in your DMs' },
  { id: 'audits', label: 'Audits or teardowns, done live' },
  { id: 'client', label: 'A client who has the result, and would talk about it' },
  { id: 'news', label: 'News, posts and comments in your space worth reacting to' },
  { id: 'camera', label: 'Someone filming while you work, with the camera already rolling' },
  { id: 'walks', label: 'Walks and drives' },
];

export const POSTS = [
  { id: 'u10', label: 'Under 10', formats: 3 },
  { id: '10', label: '10 to 14', formats: 3 },
  { id: '15', label: '15 to 19', formats: 4 },
  { id: '20', label: '20 to 24', formats: 5 },
  { id: '25', label: '25 to 29', formats: 6 },
  { id: '30', label: '30 or more', formats: 7 },
] as const;

export type ScoreId = 'clarity' | 'visibility' | 'authority' | 'quality';

export const SCORES: { id: ScoreId; name: string; q: string; next: string }[] = [
  { id: 'clarity', name: 'Clarity', q: 'Can a stranger understand what you do, who you do it for, and why you in under 10 posts?', next: 'Brand consolidation, a hook bank, the first posts of a signature series' },
  { id: 'visibility', name: 'Visibility', q: "Are people you've never met showing up in your DM's because of your content?", next: 'More content out, the right channel, a warm DM rhythm' },
  { id: 'authority', name: 'Authority', q: 'When an ICP needs your help in your category, are you one of the first 3 names they think of?', next: 'Capture proof, build a case study, show the work' },
  { id: 'quality', name: 'Quality of leads', q: 'Are the leads landing in your inbox pre sold and properly qualified?', next: "Tighten who it's for, a lead magnet ladder, posts that filter people out" },
];

export const RULES = {
  why: 'Every piece does one job. The right mix of formats gives the buyer everything they need before they buy, without having to learn new skills every week.',
  howMany: [
    'Under 10 posts a week: start with one format each from Attention, Alignment and Authorship.',
    'Add 1 format for every 5 more videos posted per week. For example: 15 posts, 4 formats. 20 posts, 5 formats. 25 posts, 6 formats. 30 posts, 7 formats.',
  ],
  capture: 'Capture first when the week has moments worth filming. Create fills what capture can\'t.',
  nothing: "If nothing in the week feeds a format, don't pick it.",
  checks: [
    'You can do it every week without a new skill.',
    'The kit and the people for its Production SOP are in place.',
    'There are questions for it in the Question bank.',
  ],
  addMore: 'Add more formats only when the current ones get captured, edited and posted on time, every week, for 4 weeks in a row.',
  review: [
    'Every 4 weeks: score Clarity, Visibility, Authority and Quality of leads, each on 1 to 5. The lowest score can add one format to its job.',
    'A new format only stays after it has won three times in the weekly review.',
  ],
  tie: 'No clear lowest score: start with Visibility, because motion produces data.',
};

export interface Pick { job: Job; format: Format | null; alsoReady: Format[]; feeds: Format[] }

/** One format per job, in his order: what the week already feeds (Capture) first, then Create
 *  if there is a media day, else nothing, with what would feed it. */
export function lineUp(formatCount: number, have: Set<SourceId>, mediaDay: boolean): Pick[] {
  const jobs = JOBS.slice(0, Math.min(4, formatCount));
  return jobs.map((job) => {
    const mine = FORMATS.filter((f) => f.job === job.id);
    const capture = mine.filter((f) => f.mode === 'Capture' && f.fedBy?.some((s) => have.has(s)));
    const create = mediaDay ? mine.filter((f) => f.mode === 'Create' && (!f.needs || f.needs.some((s) => have.has(s)))) : [];
    const ready = [...capture, ...create];
    return { job, format: ready[0] || null, alsoReady: ready.slice(1), feeds: mine };
  });
}

/** Lowest score is the bottleneck. A tie for lowest: Visibility (Playbook 10). */
export function bottleneck(scores: Record<ScoreId, number>): { id: ScoreId; tie: boolean } {
  const min = Math.min(...SCORES.map((s) => scores[s.id]));
  const lowest = SCORES.filter((s) => scores[s.id] === min);
  return lowest.length === 1 ? { id: lowest[0].id, tie: false } : { id: 'visibility', tie: true };
}
