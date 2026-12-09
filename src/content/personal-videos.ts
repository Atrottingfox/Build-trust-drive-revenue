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
  jay: {
    name: 'Jay',
    length: '5:39',
  },
  ben: {
    name: 'Ben Nash',
    length: '5:32',
  },
  jack: {
    name: 'Jack Henderson',
    length: '8:05',
  },
  jeremy: {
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
