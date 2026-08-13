import type { ClientConfig } from './types';

// ── New client template ──────────────────────────────────────────────────────
// Copy this file to <name>.ts, replace every [bracket] with the client's own
// words, then register it in index.ts. Delete fields the client's page doesn't
// need (most are required by the type — keep the shape, swap the content).
//
// Placeholders are instructions, not copy. Write in the client's voice, not a
// house voice. Card `icon` values must be one of the IconName options in
// types.ts (e.g. Zap, Video, FileText, Megaphone, Settings, BookOpen, Compass,
// Layers, Calendar, Target, Shield, Users, RefreshCw, X, AlertCircle).

export const templateClient: ClientConfig = {
  slug: '[url-slug]',                 // page lives at /c/[url-slug]
  clientName: '[Client / brand name]',
  talentName: '[Founder full name]',
  seoTitle: '[Brand]. 90 Day Authority Engine',
  seoDescription: '[One sentence describing the outcome of this engine for them.]',
  notesHref: undefined,              // e.g. '/[slug]-notes' if there is a notes page

  hero: {
    kicker: '90 Day Plan',
    titleLines: ['[Line one]', '[Line two.]'],
    sub: '[One line promise.]',
  },

  goal: {
    kicker: '01 · The Goal',
    heading: { title: '[Goal line one]', titleMuted: '[muted second line.]' },
    paras: ['[Goal paragraph 1.]', '[Goal paragraph 2.]'],
    steps: [
      { n: 'Step 1.', text: '[First earned move.]' },
      { n: 'Step 2.', text: '[Second earned move.]' },
    ],
    closerLead: '[But first.]',
    closerAccent: '[Make [Founder] the obvious choice.]',
  },

  challenge: {
    kicker: '02 · The Challenge',
    heading: { title: '[Challenge line one]', titleMuted: '[muted second line.]' },
    proof: ['[Strength 1.]', '[Strength 2.]', '[Strength 3.]'],
    proofNote: '[Caveat under the strengths.]',
    body: '[Where the opportunity actually sits.]',
    gapLabel: 'The gap',
    gap: '[The single gap to close.]',
  },

  opportunity: {
    kicker: '03 · The Opportunity',
    heading: { title: '[Opportunity line one]', titleMuted: '[muted second line.]' },
    intro: [
      { text: '[Opening framing.]' },
      { text: '[The reframe, brighter.]', strong: true },
    ],
    successKicker: 'Success criteria · Agreed in Phase 1',
    successTitle: "How we'll know it worked.",
    success: ['[Success metric 1.]', '[Success metric 2.]', '[Success metric 3.]'],
    closers: ['[If we hit these...]', "[If we don't...]"],
  },

  diagnostic: {
    kicker: '04 · The diagnostic',
    heading: { title: 'Strengths. Gaps.', titleMuted: 'Opportunities.' },
    strengths: ['[Strength.]'],
    gaps: ['[Gap.]'],
    opportunitiesLabel: 'Opportunities · Next 90 days',
    opportunities: ['[Opportunity.]'],
  },

  plan: {
    kicker: '05 · The 90 day plan',
    heading: { title: 'Install an Authority Engine.', titleMuted: 'Brand. Content. Scale.' },
    intro: '[One line setting up the three outputs.]',
    outputsLabel: 'Three core outputs',
    outputs: [
      { icon: 'Zap', title: 'Short Form', description: '[What short form does for them.]' },
      { icon: 'Video', title: 'Long Form', description: '[What long form does for them.]' },
      { icon: 'FileText', title: 'Lead Magnets', description: '[What the magnets do for them.]' },
    ],
    connectiveLabel: 'Plus the connective tissue',
    connective: [
      { icon: 'Megaphone', title: '[Connective asset 1]', description: '[What it does.]' },
      { icon: 'Settings', title: '[Connective asset 2]', description: '[What it does.]' },
    ],
    closer: '[One line that lands the plan.]',
    phasesLabel: 'Three phases',
    phases: [
      {
        num: '01',
        meta: 'Phase 01 · Build · 4 to 6 hours',
        title: '[Phase 1 title.]',
        paras: ['[Phase 1 paragraph.]'],
        byEndLabel: 'By end of Phase 1',
        byEnd: ['[Deliverable.]'],
      },
      {
        num: '02',
        meta: 'Phase 02 · Install · Weeks 1 to 4',
        title: '[Phase 2 title.]',
        paras: ['[Phase 2 paragraph.]'],
      },
      {
        num: '03',
        meta: 'Phase 03 · Tune · Weeks 5 to 12',
        title: '[Phase 3 title.]',
        paras: ['[Phase 3 paragraph.]'],
      },
    ],
  },

  risk: {
    kicker: '06 · The strategic risk we are avoiding',
    heading: { title: '[Risk line one]', titleMuted: '[muted second line.]' },
    intro: [
      { text: '[The tempting wrong move.]' },
      { text: '[The view instead.]', strong: true },
    ],
    points: ['[Point 1.]', '[Point 2.]'],
    firstGoalLabel: 'First goal',
    firstGoal: '[The first goal in one line.]',
  },

  invisibleHand: {
    kicker: '07 · The invisible hand we are about to unlock',
    heading: { title: '[Invisible hand line one]', titleMuted: '[muted second line.]' },
    intro: '[What is about to compound.]',
    cards: [
      { icon: 'Users', title: '[Card 1]', description: '[Detail.]' },
      { icon: 'Video', title: '[Card 2]', description: '[Detail.]' },
      { icon: 'Megaphone', title: '[Card 3]', description: '[Detail.]' },
    ],
    closers: [
      { text: '[Closing thought.]' },
      { text: '[Closing thought, brighter.]', strong: true },
    ],
  },

  deliverables: {
    kicker: '08 · Deliverables',
    heading: { title: '[Deliverables line one]', titleMuted: '[muted second line.]' },
    intro: '[One line on the centerpiece deliverable.]',
    items: [
      { icon: 'BookOpen', title: '[Deliverable]', description: '[Detail.]' },
      { icon: 'Compass', title: '[Deliverable]', description: '[Detail.]' },
    ],
    footnote: undefined,
  },

  howWeWork: {
    kicker: '09 · How we work',
    heading: { title: 'Roles.', titleMuted: 'Cadence.' },
    myRoleLabel: 'My role',
    myRole: ['[What you own.]'],
    teamRoleLabel: "Your team's role",
    teamRole: ['[What they own.]'],
    eventsKicker: 'Events & speaking · Shots on goal',
    eventsIntro: '[How we test working together.]',
    events: ['[Event touchpoint.]'],
    eventsCloser: '[Why it matters.]',
    cadenceKicker: 'Cadence',
    cadence: [
      { label: 'Phase 01 · Build', meta: '4 to 6 hours', body: '[What happens.]' },
      { label: 'Phase 02 · Install', meta: 'Weeks 1 to 4', items: ['[Cadence item.]'] },
      { label: 'Phase 03 · Tune', meta: 'Weeks 5 to 12', items: ['[Cadence item.]'] },
    ],
  },

  boundaries: {
    kicker: '10 · What this is not',
    heading: { title: 'Boundaries.', titleMuted: 'So we both stay sharp.' },
    intro: 'For clarity on both sides.',
    items: ['[This is not...]'],
  },

  day90: {
    kicker: '11 · What happens at Day 90',
    heading: { title: 'We sit down.', titleMuted: 'We pick one of three.' },
    intro: '[What we review before deciding.]',
    choices: [
      { icon: 'RefreshCw', num: '01', title: 'Keep going in advisory', description: '[Detail.]' },
      { icon: 'Layers', num: '02', title: 'Go deeper', description: '[Detail.]' },
      { icon: 'X', num: '03', title: 'Stop here', description: '[Detail.]' },
    ],
  },

  cta: {
    heading: '[Closing headline.]',
    lines: [
      { text: '[First line, renders italic.]' },
      { text: '[Middle line.]' },
      { text: '[Last line before the button.]' },
    ],
    buttonLabel: 'Book the working session',
    buttonHref: '[booking link]',
    subnote: '[What the call covers.]',
    notesHref: undefined,
    notesLabel: undefined,
  },
};
