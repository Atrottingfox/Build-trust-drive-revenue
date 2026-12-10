/*
  Personal video pages: authorityengine.com.au/v/<slug>

  One entry per person. The video files live in public/v/<slug>.mp4 and
  public/v/<slug>.jpg (the still shown before play). Make both with:

    scripts/add-video.sh <slug> <path to the raw video>

  Every page is unlisted: noindex, disallowed in robots.txt, reached by link only.
  A slug that is not in this list shows a plain "this link has expired" page.
*/

export type PersonalVideo = {
  /* Their name. Shows in the browser tab and the link preview, not on the page. */
  name: string;
  /* The video length, e.g. '4:12'. */
  length: string;
};

export const PERSONAL_VIDEOS: Record<string, PersonalVideo> = {
  /* Sean, 10 Dec: the Drive "Prospect video" folder. Jay is still the
     9 Dec cut until the newer Drive file is on this Mac. */
  'jay': {
    name: 'Jay',
    length: '5:39',
  },
  'nick-sinclair': {
    name: 'Nick Sinclair',
    length: '2:11',
  },
  'ben-nash': {
    name: 'Ben Nash',
    length: '4:35',
  },
  'scott-oneil': {
    name: 'Scott Oneil',
    length: '4:36',
  },
  'nathan-perdriau': {
    name: 'Nathan Perdriau',
    length: '4:58',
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
    length: '5:45',
  },
  'strategy-day-overview': {
    name: 'Strategy Day overview',
    length: '6:42',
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
    length: '10:25',
  },
  'redom-and-christian': {
    name: 'Redom & Christian',
    length: '17:41',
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
