import type { messages } from './i18n';
type Copy = typeof messages.ru;

export interface Project {
  id: string;
  title: keyof Copy["titles"];
  category: Exclude<keyof Copy["categories"], "all">;
  videoUrl: string;
  poster?: string;
  youtubeUrl?: string;
  views?: keyof Copy["views"];
}

export const projects: Project[] = [
  {
    id: '01',
    title: 'azzazin',
    category: 'motion',
    videoUrl: 'https://pub-1da93a6fafd14fe684660a2ca5bc384a.r2.dev/minion.mp4',
    poster: '/posters/minion.webp',
    youtubeUrl: 'https://youtu.be/FkxC71ai0yY?si=UviWP6_gMamyhoAF&t=81',
    views: 2500000,
  },
  {
    id: '02',
    title: 'simple',
    category: 'motion',
    videoUrl: 'https://pub-1da93a6fafd14fe684660a2ca5bc384a.r2.dev/ym_15s.mp4',
    poster: '/posters/ym_15s.png',
  },
  {
    id: '03',
    title: 'azzazin',
    category: 'motion',
    videoUrl: 'https://pub-1da93a6fafd14fe684660a2ca5bc384a.r2.dev/pudge.mp4',
    poster: '/posters/pudge.webp',
    youtubeUrl: 'https://youtu.be/FkxC71ai0yY?si=fXpmZYbOfxVyGNyU&t=243',
    views: 2500000,
  },
  {
    id: '04',
    title: 'azzazin',
    category: 'motion',
    videoUrl: 'https://pub-1da93a6fafd14fe684660a2ca5bc384a.r2.dev/tiny.mp4',
    poster: '/posters/tiny.webp',
    youtubeUrl: 'https://youtu.be/eLb9KPCpaVc?si=Lho0dRHx29H6bPIF&t=79',
    views: 900000,
  },
  {
    id: '05',
    title: 'crypto',
    category: 'motion',
    videoUrl: 'https://pub-1da93a6fafd14fe684660a2ca5bc384a.r2.dev/altcoin.mp4',
    poster: '/posters/altcoin.webp',
  },
  {
    id: '06',
    title: 'intro',
    category: 'motion',
    videoUrl: 'https://pub-1da93a6fafd14fe684660a2ca5bc384a.r2.dev/kotikyblur.mp4',
    poster: '/posters/kotikyblur.webp',
    youtubeUrl: 'https://youtu.be/UZlSUTgSqb8',
    views: 450000,
  }
];
