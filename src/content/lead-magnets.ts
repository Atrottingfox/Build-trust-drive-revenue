/*
  Lead magnet pages (Sean, 12 Dec 2026: "we could build another page like this for each of our
  lead magnet ideas"). One entry here = one page, rendered by src/pages/LeadMagnet.tsx and
  routed in App.tsx. The slug must also be added to MAGNETS in netlify/functions/lead-magnet.ts,
  which is what tags the GHL contact lead-magnet-<slug>.

  HIS WORDS ONLY. Every line here is quoted from his source, noted on each entry. No line is
  written by Claude. Frames are stills from the video itself.

  Each video is hosted on the site (public/lm or public/v) so the player can report exactly how
  far each lead watched.
*/

export type Card = {
  img: string;
  /** what's on screen, e.g. the hook being torn down */
  label?: string;
  /** his line about it */
  line?: string;
  /** Good / Bad, for teardowns */
  verdict?: 'Good' | 'Bad';
  time?: string;
};

export type LeadMagnet = {
  slug: string;
  path: string;
  name: string;
  kicker: string;
  /** big line under the title */
  lead: string;
  /** smaller line under that */
  sub?: string;
  video: { src: string; poster: string; length: string };
  /** the locked still shown before they sign up */
  still: string;
  button: string;
  chapters?: [string, string][];
  inside: { kicker: string; heading: string; sub?: string; cards: Card[] };
  steps?: { kicker: string; heading: string; items: string[] };
  quote?: { text: string; rest?: string; by: string };
  close: string;
  seo: string;
  source: string;
};

export const LEAD_MAGNETS: LeadMagnet[] = [
  {
    slug: 'hooks',
    path: '/hooks',
    name: 'Hooks That Convert',
    kicker: 'Free training, 39 min',
    lead: 'A good hook sells the first 10 seconds. The first 10 seconds sells the next 30.',
    sub: "I'm not going to sit here and say, here's how you go viral, because that's not the point. We're creating hooks that convert.",
    video: { src: '/lm/hooks-that-convert.mp4', poster: '/lm/hooks.jpg', length: '39:10' },
    still: '/lm/hooks.jpg',
    button: 'Watch the training now',
    chapters: [
      ['0:00', 'Why skip rate matters'],
      ['0:41', 'Calling out one avatar'],
      ['3:11', 'A hook is an offer'],
      ['5:28', 'Frustration to aspiration'],
      ['10:47', 'The 6 steps'],
      ['14:36', 'Teardowns: text hooks'],
      ['19:05', 'The 5 layers of relatability'],
      ['21:46', 'Teardown: Matt Peterson'],
      ['25:43', 'Teardowns: visual hooks'],
      ['29:14', 'Teardowns: verbal hooks'],
      ['31:47', 'Bad example: wrong avatar'],
      ['33:13', 'Visual plus verbal hooks'],
      ['34:30', 'Bad example: scammer video'],
      ['36:01', 'Stacking all three hooks'],
      ['37:32', 'Which hook matters most'],
    ],
    inside: {
      kicker: 'Inside the training',
      heading: "When you see them, you can't unsee them.",
      cards: [
        { img: '/lm/t1010.jpg', verdict: 'Good', time: '15:50', label: '"WhatsApp anxiety (how to solve)"', line: "This is niche as hell, but it gives them the opportunity to be like, ah, okay, I get it." },
        { img: '/lm/t1180.jpg', verdict: 'Good', time: '17:57', label: '"I\'m 20 and completely alone"', line: 'We are mirroring reality.' },
        { img: '/lm/t1320.jpg', verdict: 'Good', time: '21:46', label: '"Day 11 of driving a golf ball through my patio doors"', line: "One of the smartest pieces of content that I've ever seen because it opens a huge loop in your head." },
        { img: '/lm/t1600.jpg', verdict: 'Good', time: '26:06', label: '"A map of Australia"', line: "Who do you think is going to watch this video? It's going to be the people from Australia." },
        { img: '/lm/t1910.jpg', verdict: 'Bad', time: '31:47', label: '"The asset that never loses value"', line: "It's just the wrong avatar, dude." },
        { img: '/lm/t2040.jpg', verdict: 'Good', time: '33:54', label: '"The Harmozi method is DEAD"', line: 'He is borrowing and farming the authority of Hormozi behind him.' },
        { img: '/lm/t2100.jpg', verdict: 'Bad', time: '34:30', label: '"Being called out as a scammer"', line: "You have just built 7 million people who think that you're full of shit." },
        { img: '/lm/t2172.jpg', verdict: 'Good', time: '36:01', label: '"How to write a hook so good it is scientifically impossible to skip"', line: "He's just signalling that the thing he's about to talk about is fucking serious." },
      ],
    },
    steps: {
      kicker: '10:47',
      heading: 'These are the steps for a good hook.',
      items: [
        'Start with an idea that already has demand',
        'Identify what they already think about it',
        'Find their burning questions',
        'Open a loop',
        'Add a why us and a why now',
        'Open a new loop',
      ],
    },
    quote: {
      text: "Almost everything in marketing is easy as fuck when you know what you're talking about,",
      rest: 'all you need to do is spend more time with an ideal customer.',
      by: 'Sean Fox, 8:25',
    },
    close: "It's over to you.",
    seo: 'A good hook sells the first 10 seconds. The first 10 seconds sells the next 30. The 39 minute training on hooks that convert.',
    source: 'Training 05 transcript, Drive doc 1fwWJhRXfdcIWeTKIkQscL8F8xu6EBWxwnu3RDVuI8aA. Steps and chapters from the portal page.',
  },
  {
    slug: 'events-playbook',
    path: '/the-events-playbook',
    name: 'The Events Playbook',
    kicker: 'Free playbook walkthrough, 17 min',
    lead: 'Film it once, get marketing assets for months.',
    sub: "A room full of proof happens a few times a year. You can't reshoot it.",
    video: { src: '/v/events-playbook.mp4', poster: '/lm/events-still.jpg', length: '17:19' },
    still: '/lm/events-still.jpg',
    button: 'Watch the walkthrough now',
    inside: {
      kicker: 'Inside the playbook',
      heading: "Captured footage isn't an output. Published assets are.",
      sub: "What's the highest fucking leverage that we could get from this event?",
      /* Crops of the playbook page in the walkthrough video. Labels and lines are the
         playbook's own headings and definitions, as shown on screen. */
      cards: [
        { img: '/lm/ev-promo.jpg', time: '5:00', label: 'Promotional', line: 'If the event is happening, the event is content.' },
        { img: '/lm/ev-shorts.jpg', time: '6:00', label: 'Shorts' },
        { img: '/lm/ev-qa.jpg', time: '8:00', label: 'Question and answer', line: 'A question every buyer wants the answer to. One clip per answer.' },
        { img: '/lm/ev-testimonials.jpg', time: '8:20', label: 'Testimonials', line: 'A planned testimonial with a traditional story arc.' },
        { img: '/lm/ev-interview.jpg', time: '9:20', label: 'Client interview', line: "A client who has the ICP's aspirational outcome, walking through how they got it." },
        { img: '/lm/ev-headshots.jpg', time: '16:00', label: 'Gallery and headshots' },
      ],
    },
    steps: {
      kicker: "What you'll have at the end",
      heading: "It's not just about capturing everything. It's making sure the right assets are prioritised and published.",
      items: [
        'An output target set before the event, and checked against what the editor can actually get through',
        'Every must capture moment filmed every day',
        'A clip library: every strong moment timestamped, tagged and scored',
        'A release calendar that runs from day one to the week before the next event',
        'Testimonials with ads and the sales page, never the feed',
      ],
    },
    close: 'One event can give months of marketing assets if done right.',
    seo: 'Film it once, get marketing assets for months. The playbook for capturing a multi day event.',
    source: 'Portal playbook 16, How to capture a multi day event and get content for months, step zero and "What you\'ll have at the end". Video: public/v/events-playbook.mp4.',
  },
  {
    slug: 'content-formats',
    path: '/content-formats',
    name: 'Content Formats',
    kicker: 'Free training, 12 min',
    /* Training 07 Content Formats. Every line below is Sean's, from the transcript
       (Drive doc 1Qi5xN6V...), timestamps are the transcript's. On screen labels as shown. */
    lead: 'There are four ways that we can educate our audience.', // 0:00
    sub: "If you're just going to be teaching with education every single time, people are going to get pretty sick of it.", // 1:48
    video: { src: '/lm/content-formats.mp4', poster: '/lm/content-formats/still.jpg', length: '12:10' },
    still: '/lm/content-formats/still.jpg',
    button: 'Watch the training now',
    inside: {
      kicker: 'Inside the training',
      heading: 'I am going to show you how to think about formats.', // 0:00
      sub: 'To be transparent, almost all people are going to be more receptive to stories.', // 2:07
      cards: [
        { img: '/lm/content-formats/c28.jpg', time: '0:28', label: 'Four ways to educate', line: "Story is really just a hero's journey. Belief is just a contrarian perspective." }, // 0:44
        { img: '/lm/content-formats/c390.jpg', time: '6:30', label: 'Pick the environment by the job', line: 'Story and belief are in the affinity space and then typically the teach and demonstration are in utility.' }, // 6:35
        { img: '/lm/content-formats/c602.jpg', time: '10:02', label: 'Three avatars, six formats', line: 'We have three different avatars and we have six types of content so that each avatar has two.' }, // 10:53
      ],
    },
    steps: {
      kicker: 'The exercise',
      heading: 'I want you to take 10 ideas and I want you to select specific formats for them.', // 9:52
      items: [
        'Usually the idea is going to inform what the format naturally feels like', // 3:13
        'I typically like there to be four different environments and two of those most often are gonna be handheld', // 9:52
        'Batch them in the specific environments and then get leverage over time', // 13:07
      ],
    },
    quote: { text: "We've got ideation and we've got excavation. Excavation is where opportunity exists.", by: 'Sean Fox, Content Formats' }, // 13:07
    close: 'The best thing that we can do is find content to capture rather than create.', // 13:07
    seo: 'There are four ways that we can educate our audience. Story, belief, teach, show, and where to shoot each.',
    source: 'Portal Training 07 Content Formats. Transcript Drive doc 1Qi5xN6VL0n5UrAL2piQu-3RaAKUvD627LltQVLjMLpw. Second seo sentence is the video title card.',
  },
  {
    slug: 'story-sequences',
    path: '/story-sequences',
    name: 'Instagram Story Sequences',
    kicker: 'Free training, 5 min',
    /* Training 10. Lines are Sean's, from the transcript (Drive doc 1gbprd4V...). Card lines
       and steps are the on screen doc and overlays, word for word. */
    lead: 'Stories are one of the most effective ways to build affinity with your market.', // 3:11
    sub: "The people who are on the fence, they're fucking watching us like hawks.", // 4:25
    video: { src: '/lm/story-sequences.mp4', poster: '/lm/story-sequences/still.jpg', length: '5:12' },
    still: '/lm/story-sequences/still.jpg',
    button: 'Watch the training now',
    inside: {
      kicker: 'Inside the training',
      heading: 'Four frames, once a week.', // title card
      sub: "The ones who are interested, they're gonna go down the layers and it gets them to self-identify.", // 1:42
      cards: [
        { img: '/lm/story-sequences/c40.jpg', time: '0:40', label: 'First step', line: 'Open your photo album. Pick a photo from your actual day or week.' },
        { img: '/lm/story-sequences/c124.jpg', time: '2:04', label: 'The four frames', line: 'Broad and relatable, nothing about business. Your work. Demand, or a result. The next step.' },
        { img: '/lm/story-sequences/c236.jpg', time: '3:56', label: 'Give to ask', line: 'At least three stories a week before the invitation.' },
      ],
    },
    steps: {
      kicker: 'Post the frames, back to back',
      heading: "We're going from broad into business.", // 1:42
      items: [
        'Frame 1. Relatable. Post the day photo. Caption it broad and open.',
        'Frame 2. Post the work photo, something about work. Say what you built or worked on this week.',
        'Frame 3. Post the demand photo. Show a real person choosing to work with you, the result they got.',
        'Frame 4. Post an invitation. DM a word, reply to this, tap the link.',
        'Check replies and DMs on frame 4. Ignore view counts.',
      ],
    },
    quote: { text: 'They want the solution. They want to buy. We need to give them the opportunity to.', by: 'Sean Fox, Story Sequences' }, // 4:25
    close: 'Post a story sequence, see what happens.', // 5:59
    seo: 'Stories are one of the most effective ways to build affinity with your market. Four frames, once a week.',
    source: 'Portal Training 10 Instagram Story Sequences. Transcript Drive doc 1gbprd4VbipBZBU4RYcz5o8OO7YeJYS60CSQp6hqfUKQ. Steps and card lines are the on screen doc.',
  },
];

export const leadMagnetBySlug = (slug: string) => LEAD_MAGNETS.find((m) => m.slug === slug);
