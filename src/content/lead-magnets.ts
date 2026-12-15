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
  {
    slug: 'case-studies',
    path: '/case-study-videos',
    name: 'Case Study Videos That Convert',
    kicker: 'Free training, 19 min',
    lead: 'When we create case studies, our clients are the heroes.', // [0:49]
    sub: 'We are going to create case study reels that actually convert.', // [0:00]
    video: { src: '/lm/case-studies.mp4', poster: '/lm/case-studies/still.jpg', length: '18:48' },
    still: '/lm/case-studies/still.jpg', // video 5:00, The beats overlay plus the Marco reel
    button: 'Watch the training now',
    /* Only chapters anchored on frames. The indirect example, the Taki story and B2C vs B2B could
       not be placed in this cut without a timed transcript of the video itself. */
    chapters: [
      ['0:00', 'Why testimonials are dated'],
      ['1:30', 'Two ways to do it'],
      ['2:40', 'Teardown: Marco'],
      ['5:00', 'The beats'],
      ['9:10', '1.2 million views'],
      ['14:20', 'The case study checklist'],
    ],
    inside: {
      kicker: 'Inside the training',
      heading: "We're just taking the demand that exists and we're pushing it into one clear path.", // [2:16]
      sub: "Really, really simple when you know how to do it. Really hard when you don't.", // [20:10] to [20:30]
      cards: [
        { img: '/lm/case-studies/c90.jpg', time: '1:30', label: 'Two ways to do it', line: "These guys absolutely crushed it, they came in, they were at 20k, now they're at 80k." }, // [0:49]
        { img: '/lm/case-studies/c160.jpg', time: '2:40', label: 'The case study', line: "It's not common that I will see a case study and feel like it was done so well that I will mention it to people." }, // [2:51]
        { img: '/lm/case-studies/c300.jpg', time: '5:00', label: 'The beats', line: "Realistically, what we're looking at is current belief, desired belief, unique mechanism in order to get there." }, // [4:11]
        { img: '/lm/case-studies/c302.jpg', time: '5:02', label: 'The identity thermostat', line: 'Shattered the belief, installed the new one.' }, // [4:11]
        { img: '/lm/case-studies/c550.jpg', time: '9:10', label: '"Change"', line: "This has been going for probably over a year and he's still getting leads every single day." }, // [9:18]
        { img: '/lm/case-studies/c600.jpg', time: '10:00', label: 'Marco', line: "Marco didn't just change his body. He changed his entire operating system." }, // [7:39] to [7:53]
        { img: '/lm/case-studies/c630.jpg', time: '10:30', label: '1.2 million views', line: '1.2 million views on a fucking case study. One video changed his entire business.' }, // [9:04]
        { img: '/lm/case-studies/c912.jpg', time: '15:12', label: 'Case study checklist', line: 'Current state, desired state, current belief, required belief to buy, unique mechanism.' }, // [15:23]
      ],
    },
    steps: {
      kicker: 'The case study checklist',
      heading: "That's what we're really looking at when we're looking at the case study type videos.", // [16:04]
      items: [
        'Current state, desired state', // [15:23]
        'Current belief, required belief to buy', // [15:23]
        'Unique mechanism into desired outcome and unexpected benefit', // [15:23]
        "What have they tried? And why it didn't work.", // [16:04]
        'Plus what we can blame.', // [16:18]
        'Anchor solution in reality with metaphor people understand.', // [16:18]
      ],
    },
    quote: {
      text: 'When we know how to do this right, we can enable and empower the right people to see their future state,', // [9:44]
      rest: 'give them the path they otherwise never would have known that they could have taken.', // [9:44]
      by: 'Sean Fox', // transcript 9:44; video time not confirmed in this cut
    },
    close: "When we do it right in organic content it cranks because it's gonna double as an ad.", // [20:30]
    seo: 'When we create case studies, our clients are the heroes. We are going to create case study reels that actually convert.', // [0:49] + [0:00]
    source: 'Training 11 transcript, Drive doc 1bSNZZCJjh5GBLnWlH4ZNxLkjSEcijcaDu5xP9CyG2oU (TRANSCRIPT section only). Frames from 11.mp4.',
  },
  {
    slug: 'stealing-ideas',
    path: '/stealing-ideas',
    name: 'Stealing Ideas Effectively',
    kicker: 'Free training, 11 min',
    lead: "We don't steal it all, we steal the patterns.", // [5:45]
    sub: "Everyone is just hijacking and pulling and wearing a mask that isn't theirs.", // [0:14]
    video: { src: '/lm/stealing-ideas.mp4', poster: '/lm/stealing-ideas/still.jpg', length: '11:26' },
    still: '/lm/stealing-ideas/still.jpg', // video 1:00, Sean plus the "best font pairings" post
    button: 'Watch the training now',
    chapters: [
      ['0:00', 'Stealing ideas incorrectly'],
      ['0:40', 'Best font pairings'],
      ['2:30', 'The contrarian graph'],
      ['5:30', 'Hook stacking'],
      ['8:30', 'Making it your own'],
    ],
    inside: {
      kicker: 'Inside the training',
      heading: 'This is how we steal effectively.', // [5:45]
      sub: "What we're going to do here is we're going to craft your differentiation just by selecting types of content that is just like you.", // [0:14]
      cards: [
        { img: '/lm/stealing-ideas/c60.jpg', time: '1:00', label: '"Best font pairings"', line: 'Number one, you borrowed the authority of Walter White.' }, // [1:07]
        { img: '/lm/stealing-ideas/c80.jpg', time: '1:20', label: '"Arial Bold, Epic Pro"', line: "It's so simple. It's clean. It is aesthetically pleasing and no explanation necessary." }, // [1:20]
        { img: '/lm/stealing-ideas/c150.jpg', time: '2:30', label: '"Fix your deadlift setup"', line: "He says this thing or that. It's this versus that." }, // [4:26]
        { img: '/lm/stealing-ideas/c175.jpg', time: '2:55', label: "This graph doesn't tell you why people scrolled away", line: "He's taken something that everybody knows, right? Like if you're on this app, you know this graph." }, // [2:41]
        { img: '/lm/stealing-ideas/c225.jpg', time: '3:45', label: '"Leg day routine"', line: "The people who are there, they're already interested in the thing. So when you speak their language, they lean in." }, // [5:45]
        { img: '/lm/stealing-ideas/c335.jpg', time: '5:35', label: 'Hook stacking', line: "What he really is stacking is he's stacking the consequence." }, // [6:36]
        { img: '/lm/stealing-ideas/c480.jpg', time: '8:00', label: 'Super hooks', line: "It's almost as though he's showing and then undermining and then showing and then undermining." }, // [7:35]
      ],
    },
    steps: {
      kicker: 'The exercise',
      heading: 'What I would love to see from you is for you to do exactly what I just did.', // [11:12]
      items: [
        "Take three, three videos that you've seen perform really, really well and remix it.", // [11:32]
        'Take the core psychology of what made them work and actually write it down.', // [11:32]
        'Be like, this is why, this is why, this is why.', // [11:32]
        'Understand how you can stack your own version of it, because everything is a template.', // [11:32]
        'Pull out the parts that are templatisable and just say insert x here.', // [11:53]
      ],
    },
    quote: {
      text: "We're looking for the levers,", // [5:45]
      rest: "we're looking for the desire levers of what makes something work and then we're trying to recreate explicitly what that is.", // [5:45]
      by: 'Sean Fox', // transcript 5:45; video time not confirmed
    },
    close: 'The best thing that you can do is study the high performers.', // [11:53]
    seo: "We don't steal it all, we steal the patterns. Everyone is just hijacking and pulling and wearing a mask that isn't theirs.", // [5:45] + [0:14]
    source: 'Training 13 transcript, Drive doc 1w6KvF8fVOOciU0bR49i7i3N563HFdrwl69F9MRc_XVI (TRANSCRIPT section only). Frames from 13.mp4.',
  },
  {
    slug: 'positioning',
    path: '/positioning-training', // moved 15 Dec 2026: /positioning is the gated Positioning 10 exercise
    name: 'Positioning, Values and Differentiation',
    kicker: 'Free training, 6 min',
    lead: "If you own a category, there's no such thing as having competition.", // [~0:05]
    sub: "Someone who's going to buy from one founder is typically not going to buy from another founder.", // [~0:15]
    video: { src: '/lm/positioning.mp4', poster: '/lm/positioning/still.jpg', length: '6:03' },
    still: '/lm/positioning/still.jpg', // video 0:12, talking head (no showing frame exists)
    button: 'Watch the training now',
    inside: {
      kicker: 'Inside the training',
      heading: 'These are the four things you can differentiate yourself with.', // [~2:25]
      sub: 'The way that we need to differentiate ourselves is from our values.', // [~0:22]
      cards: [], // none: no frame in the video shows anything but Sean talking
    },
    steps: {
      kicker: 'The four core things',
      heading: "There's four core things that you can do inside of your content that is going to differentiate you in the market.", // [~1:58]
      items: [
        'You can talk about your stories.', // [~2:04]
        "You can talk about your data, the data that you have access to because of what you've done in the past.", // [~2:07]
        'You can talk about your case studies.', // [~2:13]
        "You've got your methods and your mechanisms.", // [~2:21]
      ],
    },
    quote: {
      text: 'The harsh truth is you will never lead an industry', // [~2:37]
      rest: 'unless you have a creative director that does this right.', // [~2:37]
      by: 'Sean Fox', // time estimated, so left off
    },
    close: "It's your duty to get somebody from pain to aspiration.", // [~3:43]
    seo: "If you own a category, there's no such thing as having competition. The way that we need to differentiate ourselves is from our values.", // [~0:05] + [~0:22]
    source: 'Training 21, Drive auto transcript of video file 1TGQdchAdUKP_pC_flofK2Bylsg4LVq-3 (no timestamps). Still from 21.mp4.',
  },
];

export const leadMagnetBySlug = (slug: string) => LEAD_MAGNETS.find((m) => m.slug === slug);
