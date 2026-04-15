export type HeroContent = {
  appName: string;
  eyebrow: string;
  status: string;
  tagline: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  mockup: {
    src: string;
    alt: string;
    caption: string;
  };
};

export type ShowcaseMediaItem = {
  title: string;
  description: string;
  type: 'image' | 'video';
  src: string;
  alt: string;
};

export type FeatureItem = {
  title: string;
  description: string;
  icon: string;
};

export type ContactFieldLabels = {
  name: string;
  email: string;
  reason: string;
  message: string;
  submit: string;
};

export type ContactReasonOption = {
  value: string;
  label: string;
};

export type AppContent = {
  seo: {
    title: string;
    description: string;
  };
  hero: HeroContent;
  showcase: {
    heading: string;
    description: string;
    items: ShowcaseMediaItem[];
  };
  features: {
    heading: string;
    description: string;
    items: FeatureItem[];
  };
  about: {
    heading: string;
    description: string;
    audienceTitle: string;
    audienceDescription: string;
  };
  contact: {
    heading: string;
    description: string;
    labels: ContactFieldLabels;
    reasons: ContactReasonOption[];
    successMessage: string;
  };
  footer: {
    supportEmail: string;
    copyrightName: string;
    templateNote: string;
  };
};

export const appContent: AppContent = {
  seo: {
    title: 'TrackVault | Private Music Storage and Playback for iPhone',
    description:
      'TrackVault is an iPhone music vault for importing, organizing, storing, and playing your personal audio library offline.',
  },
  hero: {
    appName: 'TrackVault',
    eyebrow: 'Private music storage and playback for iPhone',
    status: 'Local import, playlists, light and dark themes, and now playing controls',
    tagline: 'A private music library for the tracks you actually want to keep.',
    description:
      'TrackVault gives you a clean iPhone home for imported songs, playlist management, built-in playback, and polished light and dark layouts. Once listeners already have local copies on their phone, they can play that library back without depending on a paid streaming subscription.',
    primaryCta: {
      label: 'View on GitHub',
      href: 'https://github.com/austinjclifton/TrackVault',
    },
    secondaryCta: {
      label: 'See Features',
      href: '#showcase',
    },
    mockup: {
      src: '/images/trackvault-library-light.png',
      alt: 'TrackVault light mode library screen shown on iPhone',
      caption: 'Library view with playlists, search, and imported tracks.'
    },
  },
  showcase: {
    heading: 'Three key app views shown with real product screens',
    description:
      'These screens show the real TrackVault experience: importing audio, browsing the library in light or dark mode, and controlling playback from the now playing sheet.',
    items: [
      {
        title: 'Import from camera roll or files',
        description: 'Import audio files directly or extract audio from video sources without relying on a backend service.',
        type: 'image',
        src: '/images/trackvault-import-sheet.png',
        alt: 'TrackVault import sheet with camera roll and files options',
      },
      {
        title: 'Light and dark library views',
        description: 'The library remains clear and consistent in both themes, so the app feels polished in light mode and dark mode alike.',
        type: 'image',
        src: '/images/trackvault-library-dark.png',
        alt: 'TrackVault dark mode library with imported tracks visible',
      },
      {
        title: 'Now playing stays close at hand',
        description: 'Playback controls stay in a persistent sheet so listeners can keep browsing the library while the current track remains easy to reach.',
        type: 'image',
        src: '/images/trackvault-now-playing.png',
        alt: 'TrackVault now playing sheet over the library screen',
      },
    ],
  },
  features: {
    heading: 'Core features for a personal music vault',
    description:
      'TrackVault is built around ownership and control: import the audio you want, organize it your way, and keep the interface clear enough for everyday listening.',
    items: [
      {
        title: 'Private local storage',
        description: 'Imported tracks are saved into app-managed storage so the library remains available on the device itself.',
        icon: 'storage',
      },
      {
        title: 'Audio from multiple sources',
        description: 'Import supported audio files or extract usable audio from videos and screen recordings.',
        icon: 'import',
      },
      {
        title: 'Metadata editing',
        description: 'Edit track titles, artist information, and artwork so the library stays accurate, clean, and searchable.',
        icon: 'edit',
      },
      {
        title: 'Fast library search',
        description: 'Filter tracks by title or artist and move through a growing collection quickly.',
        icon: 'search',
      },
      {
        title: 'Playlist management',
        description: 'Create playlists, add and remove tracks, pin important collections, and keep artwork with each set.',
        icon: 'playlist',
      },
      {
        title: 'Light and dark themes',
        description: 'Switch between light and dark appearance modes without losing the clarity of the library or playback views.',
        icon: 'theme',
      },
    ],
  },
  about: {
    heading: 'Made for listeners who keep their own library',
    description:
      'TrackVault is built for people who save rare edits, unfinished demos, reference tracks, ripped audio, and personal collections that do not belong inside a streaming-first workflow.',
    audienceTitle: 'Who TrackVault fits',
    audienceDescription:
      'It fits collectors, DJs, producers, songwriters, and anyone who wants one dependable iPhone library for imported music, direct playback, and offline listening from local files they already keep on their device.',
  },
  contact: {
    heading: 'One place for support, access, and product questions',
    description:
      'Use this form to contact the developer, request product information, ask for beta access, report a bug, or send a general inquiry. It is still client-side only, so connect it to your preferred email or form backend when you are ready.',
    labels: {
      name: 'Name',
      email: 'Email',
      reason: 'What do you need?',
      message: 'Message',
      submit: 'Send Request',
    },
    reasons: [
      { value: 'contact', label: 'Contact the developer' },
      { value: 'info', label: 'Request product info' },
      { value: 'beta', label: 'Request beta access' },
      { value: 'bug', label: 'Report a bug' },
      { value: 'feature', label: 'Suggest a feature' },
      { value: 'other', label: 'Something else' },
    ],
    successMessage:
      'Thank you. This form is ready to be connected to your support or product inquiry workflow.',
  },
  footer: {
    supportEmail: 'ajcdev0@gmail.com',
    copyrightName: 'TrackVault',
    templateNote: 'TrackVault is an iPhone app for storing, organizing, and playing your personal music library.',
  },
};
