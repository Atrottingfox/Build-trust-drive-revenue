// ── Client config schema ────────────────────────────────────────────────────
// One config object describes one client's Authority Engine hub page.
// The page components (src/pages/client/*) read from this. To run the system
// for a new person: copy _template.ts, fill it in, register it in index.ts.
//
// Rule: copy the client's words verbatim. This is a structured form for THEIR
// content, not a place to invent copy.

// Icons are referenced by name (string) so config files stay declarative and
// the template is easy to fill. Valid names are mapped to lucide icons in
// src/pages/client/icons.ts — add there if you need a new one.
export type IconName =
  | 'Target' | 'BookOpen' | 'Video' | 'Mic' | 'BarChart3' | 'Users'
  | 'Megaphone' | 'Layers' | 'RefreshCw' | 'Calendar' | 'Settings'
  | 'FileText' | 'Check' | 'Compass' | 'Eye' | 'Zap' | 'Shield'
  | 'AlertCircle' | 'X';

// A heading rendered in two tones: white main line(s), muted second line.
export interface SplitHeading {
  title: string;       // white
  titleMuted?: string; // zinc-500, rendered on its own line under the title
}

export interface IconCard {
  icon: IconName;
  title: string;
  description: string;
}

// A paragraph that can optionally render in the brighter "strong" tone.
export interface Para {
  text: string;
  strong?: boolean;
}

export interface Phase {
  num: string;          // "01"
  meta: string;         // "Phase 01 · Build · 4 to 6 hours"
  title: string;
  paras: string[];
  byEndLabel?: string;  // "By end of Phase 1"
  byEnd?: string[];     // bullet list
}

export interface CadenceCard {
  label: string;        // "Phase 01 · Build"
  meta: string;         // "4 to 6 hours"
  body?: string;        // single paragraph form
  items?: string[];     // OR bullet list form
}

export interface DecisionCard {
  icon: IconName;
  num: string;
  title: string;
  description: string;
}

export interface ClientConfig {
  // ── identity / meta ──
  slug: string;            // URL segment: /c/<slug>
  clientName: string;      // "Undeniable"
  talentName: string;      // "Rhys Livingston"
  seoTitle: string;
  seoDescription: string;
  notesHref?: string;      // working-notes page, if any

  // ── HERO ──
  hero: {
    kicker: string;        // "90 Day Plan"
    titleLines: string[];  // ["The Undeniable", "Authority Engine."]
    sub: string;
  };

  // ── 01 · THE GOAL ──
  goal: {
    kicker: string;
    heading: SplitHeading;
    paras: string[];
    steps: { n: string; text: string }[];
    closerLead: string;    // "But first."
    closerAccent: string;  // "Make Rhys Livingston Undeniable."
  };

  // ── 02 · THE CHALLENGE ──
  challenge: {
    kicker: string;
    heading: SplitHeading;
    proof: string[];        // checklist inside the card
    proofNote: string;      // "Once you're inside."
    body: string;
    gapLabel: string;       // "The gap"
    gap: string;
  };

  // ── 03 · THE OPPORTUNITY ──
  opportunity: {
    kicker: string;
    heading: SplitHeading;
    intro: Para[];
    successKicker: string;  // "Success criteria · Agreed in Phase 1"
    successTitle: string;   // "How we'll know it worked."
    success: string[];
    closers: string[];
  };

  // ── 04 · THE DIAGNOSTIC ──
  diagnostic: {
    kicker: string;
    heading: SplitHeading;
    strengths: string[];
    gaps: string[];
    opportunitiesLabel: string; // "Opportunities · Next 90 days"
    opportunities: string[];
  };

  // ── 05 · THE 90 DAY PLAN ──
  plan: {
    kicker: string;
    heading: SplitHeading;
    intro: string;
    outputsLabel: string;       // "Three core outputs"
    outputs: IconCard[];
    connectiveLabel: string;    // "Plus the connective tissue"
    connective: IconCard[];
    closer: string;             // the highlighted one-liner
    phasesLabel: string;        // "Three phases"
    phases: Phase[];
  };

  // ── 06 · STRATEGIC RISK ──
  risk: {
    kicker: string;
    heading: SplitHeading;
    intro: Para[];
    points: string[];
    firstGoalLabel: string;     // "First goal"
    firstGoal: string;
  };

  // ── 07 · INVISIBLE HAND ──
  invisibleHand: {
    kicker: string;
    heading: SplitHeading;
    intro: string;
    cards: IconCard[];
    closers: Para[];
  };

  // ── 08 · DELIVERABLES ──
  deliverables: {
    kicker: string;
    heading: SplitHeading;
    intro: string;
    items: IconCard[];
    footnote?: { text: string; linkHref: string; linkLabel: string };
  };

  // ── 09 · HOW WE WORK ──
  howWeWork: {
    kicker: string;
    heading: SplitHeading;
    myRoleLabel: string;
    myRole: string[];
    teamRoleLabel: string;
    teamRole: string[];
    eventsKicker: string;
    eventsIntro: string;
    events: string[];
    eventsCloser: string;
    cadenceKicker: string;
    cadence: CadenceCard[];
  };

  // ── 10 · BOUNDARIES ──
  boundaries: {
    kicker: string;
    heading: SplitHeading;
    intro: string;
    items: string[];
  };

  // ── 11 · DAY 90 DECISION ──
  day90: {
    kicker: string;
    heading: SplitHeading;
    intro: string;
    choices: DecisionCard[];
  };

  // ── CTA ──
  cta: {
    heading: string;
    lines: Para[];          // stacked paragraphs above the button
    buttonLabel: string;
    buttonHref: string;     // booking link
    subnote: string;        // under the button
    notesHref?: string;
    notesLabel?: string;
  };
}
