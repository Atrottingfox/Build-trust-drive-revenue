/*
  Personal video pages: authorityengine.com.au/v/<slug>

  One entry per person. The video files live in public/v/<slug>.mp4 and
  public/v/<slug>.jpg (the still shown before play). Make both with:

    scripts/add-video.sh <slug> <path to the raw video>

  Every page is unlisted and reached by link only (Sean, 10 Dec):
  - This list never reaches a browser. netlify/edge-functions/personal-video.ts
    reads it on the server and gives each page only its own entry. Never import
    it into the page or anything else in src.
  - Every page, .mp4 and .jpg sends X-Robots-Tag: noindex. /v/ is deliberately
    not in robots.txt (see netlify.toml for why).
  A slug that is not in this list is a 404 showing "this link is no longer active".
*/

export type PersonalVideo = {
  /* Their name. Shows in the browser tab and the link preview, not on the page. */
  name: string;
  /* The video length, e.g. '4:12'. */
  length: string;
  /* Optional link preview line, for a page that is not one person. Default: "A private video for <name>." */
  about?: string;
};

export const PERSONAL_VIDEOS: Record<string, PersonalVideo> = {
  /* Sean, 10 Dec: the Drive "Prospect video" folder. */
  'jay': {
    name: 'Jay',
    length: '5:30',
  },
  'nick-sinclair': {
    name: 'Nick Sinclair',
    length: '2:09',
  },
  'ben-nash': {
    name: 'Ben Nash',
    length: '4:35',
  },
  'scott-oneil': {
    name: 'Scott Oneil',
    length: '4:19',
  },
  'nathan-perdriau': {
    name: 'Nathan Perdriau',
    length: '4:50',
  },
  'davie-fogarty': {
    name: 'Davie Fogarty',
    length: '5:15',
  },
  'calvin-coyles': {
    name: 'Calvin Coyles',
    length: '5:24',
  },
  'harry-sanders': {
    name: 'Harry Sanders',
    length: '5:30',
  },
  /* Sean, 11 Dec: "this is an events playbook ... so i can send it through". */
  'events-playbook': {
    name: 'Events playbook',
    length: '17:19',
    about: 'A private video from The Authority Engine.',
  },
  'strategy-day-overview': {
    name: 'Strategy Day overview',
    length: '5:51',
  },
  'jack-henderson': {
    name: 'Jack Henderson',
    length: '7:24',
  },
  'matt-purcell': {
    name: 'Matt Purcell',
    length: '7:46',
  },
  'nathan-chan': {
    name: 'Nathan Chan',
    length: '9:04',
  },
  'jeremy': {
    name: 'Jeremy',
    length: '9:04',
  },
  'redom-and-christian': {
    name: 'Redom & Christian',
    length: '17:41',
  },
  /* Sean, 11 Dec. */
  'todelete': {
    name: 'The bottlenecks',
    length: '4:19',
  },
  // example: {
  //   name: 'Jacob',
  //   length: '4:12',
  // },
};

/* Old links that were already live, so anything already sent still opens. */
export const PERSONAL_VIDEO_ALIASES: Record<string, string> = {
  ben: 'ben-nash',
  jack: 'jack-henderson',
};
