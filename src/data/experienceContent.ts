import albumCover10 from '../assets/mhien/album-cover-10.jpg';
import clip2 from '../assets/mhien/clip-2.jpg';
import clip3 from '../assets/mhien/clip-3.jpg';
import clip4 from '../assets/mhien/clip-4.jpg';
import clip5 from '../assets/mhien/clip-5.jpg';
import clip6 from '../assets/mhien/clip-6.jpg';
import clip7Portrait from '../assets/mhien/clip-7-portrait.jpg';
import clip8 from '../assets/mhien/clip-8.jpg';
import clip9 from '../assets/mhien/clip-9.jpg';
import atMyWorstMp3 from '../assets/music/at-my-worst.mp3';
import youreBeautifulMp3 from '../assets/music/youre-beautiful.mp3';
import oneCallAwayMp3 from '../assets/music/one-call-away.mp3';
import loveStoryMp3 from '../assets/music/love-story.mp3';

export type SceneId = 'opening' | 'greeting' | 'hub';
export type ModalId = 'music' | 'seasons' | 'letter' | 'surprise';

export const BG_MUSIC_META = {
  title: 'At My Worst',
  artist: 'Pink Sweat$',
  audioUrl: atMyWorstMp3,
};

export interface OpeningDialogStep {
  id: number;
  lines: [string, string];
  acceptLabel: string;
  declineLabel: string;
  giantAccept?: boolean;
}

export const OPENING_STEPS: OpeningDialogStep[] = [
  {
    id: 0,
    lines: ['Love, will you', 'blow this?'],
    acceptLabel: 'Yes',
    declineLabel: 'No',
  },
  {
    id: 1,
    lines: ['OOOPS ERROR!', 'Try it, please.'],
    acceptLabel: 'Start',
    declineLabel: 'Ignore',
  },
  {
    id: 2,
    lines: ['Are you sure about that?', 'Give me a chance.'],
    acceptLabel: 'Ok',
    declineLabel: 'no',
    giantAccept: true,
  },
];

export interface PlaylistTrack {
  id: string;
  number: number;
  title: string;
  artist: string;
  duration: string;
  durationSec: number;
  audioUrl: string;
}

export const PLAYLIST_META = {
  title: "You're beautiful",
  author: 'foryoumydarling',
  coverUrl: albumCover10,
  tracks: [
    {
      id: 'youre-beautiful',
      number: 1,
      title: "You're Beautiful",
      artist: 'James Blunt',
      duration: '03:35',
      durationSec: 215,
      audioUrl: youreBeautifulMp3,
    },
    {
      id: 'one-call-away',
      number: 2,
      title: 'One Call Away',
      artist: 'Charlie Puth',
      duration: '03:01',
      durationSec: 181,
      audioUrl: oneCallAwayMp3,
    },
    {
      id: 'love-story',
      number: 3,
      title: 'Love Story',
      artist: 'Taylor Swift',
      duration: '03:53',
      durationSec: 233,
      audioUrl: loveStoryMp3,
    },
  ] satisfies PlaylistTrack[],
};

export interface SeasonPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  slotClass: string;
}

export const SEASON_PHOTOS: SeasonPhoto[] = [
  {
    id: 's1',
    src: clip4,
    alt: 'Memory photo from clip 4',
    caption: 'soft gaze, warm afternoon',
    slotClass: 'stamp-slot-1',
  },
  {
    id: 's2',
    src: clip3,
    alt: 'Memory photo from clip 3',
    caption: 'my favorite quiet smile',
    slotClass: 'stamp-slot-2',
  },
  {
    id: 's3',
    src: clip8,
    alt: 'Memory photo from clip 8',
    caption: 'golden hour glow',
    slotClass: 'stamp-slot-3',
  },
  {
    id: 's4',
    src: clip2,
    alt: 'Memory collage from clip 2',
    caption: 'four frames of pure cuteness',
    slotClass: 'stamp-slot-4',
  },
  {
    id: 's5',
    src: clip6,
    alt: 'Memory photo from clip 6',
    caption: 'sweetest little daydream',
    slotClass: 'stamp-slot-5',
  },
  {
    id: 's6',
    src: clip5,
    alt: 'Memory photo from clip 5',
    caption: 'effortlessly glowing',
    slotClass: 'stamp-slot-6',
  },
  {
    id: 's7',
    src: clip9,
    alt: 'Memory photo from clip 9',
    caption: 'wind in your hair, peace in my heart',
    slotClass: 'stamp-slot-7',
  },
];

export const LETTER_CONTENT = {
  openingLine: 'to my special one,',
  bodyParagraphs: [
    'happy birthday to the person who makes every ordinary day feel a little warmer, softer, and brighter just by being in it.',
    'thank you for your gentle heart, your endless patience, and the quiet magic you bring into every season we share.',
    'may this new year bring you calm mornings, loud laughter, and every dream you have been carrying close.',
    'always cheering for every version of you.',
  ],
};

export const SURPRISE_PORTRAIT = {
  src: clip7Portrait,
  alt: 'Birthday portrait from clip 7 with party hat and birthday cake',
  leftCompliments: ['kind', 'gentle', 'hardworking', 'humble'],
  rightCompliments: ['caring', 'adorable', 'supportive', 'patient', 'creative'],
};
