export const messages = {
  ru: {
    description: 'Портфолио Александра — видеомонтаж и моушн-дизайн.',
    top: 'Наверх', nav: 'Разделы', portfolio: 'Портфолио', about: 'Обо мне', contact: 'Контакты', language: 'Язык — русский. Переключить на английский',
    intro: 'Вступление', editing: 'видеомонтаж', editor: 'видеомонтажёр', motion: 'МОУШН',
    tagline: 'собираю кадры в истории, которые хочется досмотреть', toWork: 'К работам',
    work: 'Работы', categories: { all: 'Все', motion: 'Моушн', ui: 'UI Стиль' },
    titles: { azzazin: 'Стиль Azzazin', simple: 'Простой Моушн', crypto: 'Крипта', intro: 'Моушн интро' },
    views: { 2500000: '2,5 млн просмотров', 900000: '900 тыс просмотров', 450000: '450 тыс просмотров' },
    preview: 'Превью', watch: 'Смотреть на YouTube', link: (name: string) => 'Смотреть «' + name + '» на YouTube (в новой вкладке)',
    name: 'Александр', heading: 'я Александр',
    bio: 'Работаю в разных сферах c разными авторами, специализируюсь в storytelling визуально показываю и рассказываю всю суть идеи автора в видео',
    telegram: 'Телеграм', email: 'Почта', copy: 'Скопировать email', copied: 'Email скопирован',
    cat: 'Кот BLDRN', theme: 'Сменить тему, сейчас ', close: 'Закрыть',
  },
  en: {
    description: 'Alexander’s video editing and motion design portfolio.',
    top: 'Back to top', nav: 'Sections', portfolio: 'Portfolio', about: 'About me', contact: 'Contact', language: 'Language is English. Switch to Russian',
    intro: 'Introduction', editing: 'video editing', editor: 'video editor', motion: 'MOTION',
    tagline: 'I turn footage into stories you want to watch to the end', toWork: 'View projects',
    work: 'Work', categories: { all: 'All', motion: 'Motion', ui: 'UI Design' },
    titles: { azzazin: 'Azzazin Style', simple: 'Simple Motion', crypto: 'Crypto', intro: 'Motion Intro' },
    views: { 2500000: '2.5M views', 900000: '900K views', 450000: '450K views' },
    preview: 'Preview', watch: 'Watch on YouTube', link: (name: string) => 'Watch “' + name + '” on YouTube (opens in a new tab)',
    name: 'Alexander', heading: 'I’m Alexander',
    bio: 'I work with creators across a range of fields. I specialize in visual storytelling, using editing and motion design to bring each creator’s ideas to life.',
    telegram: 'Telegram', email: 'Email', copy: 'Copy email address', copied: 'Email address copied',
    cat: 'BLDRN’s cat', theme: 'Change theme, current theme: ', close: 'Close',
  },
};

export type Language = keyof typeof messages;
export const languageKey = 'bldrn-lang';

// Run before the first paint of the static Russian HTML.
export const languageInit = `(() => {
  let lang;
  try { lang = localStorage.getItem('${languageKey}'); } catch {}
  if (lang !== 'ru' && lang !== 'en') {
    const list = navigator.languages?.length ? navigator.languages : [navigator.language || 'ru'];
    lang = list.some(code => /^ru(-|$)/i.test(code)) ? 'ru' : 'en';
  }
  if (lang === 'en') {
    const root = document.documentElement;
    root.lang = lang;
    root.dataset.translating = '';
    setTimeout(() => { delete root.dataset.translating; }, 2500);
  }
})();`;
