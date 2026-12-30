export const AVATAR_SIZE = 512;

export const AVATAR_CREDITS = 1;

export const FREE_CREDITS = 5;

export const HOME_QUESTIONS = [
  {
    question: 'Is it free?',
    answer: `Yes. You can download the ready-made avatars and Steam artworks for free, and you do not need an account. A new account also gets ${FREE_CREDITS} free credits to create avatars with AI. Each new avatar uses ${AVATAR_CREDITS} credit.`,
  },
  {
    question: 'Where can I use the avatars?',
    answer:
      'Use them on your own profiles: Discord, Steam, Xbox, PlayStation, Twitch and other websites. You cannot sell the ready-made avatars.',
  },
  {
    question: 'How large are the pictures?',
    answer: `A ready-made avatar is a square JPEG of ${AVATAR_SIZE} × ${AVATAR_SIZE} pixels. An avatar that you create is 1024 × 1024 pixels.`,
  },
  {
    question: 'Can I see an avatar on my profile first?',
    answer:
      'Yes. Open an avatar to see it on example pages of Discord, Steam, Xbox, PlayStation and Twitch before you download it.',
  },
  {
    question: 'What can I not create?',
    answer:
      'We do not make pictures of real people, famous characters or graphic content.',
  },
];

export const ARTWORK_QUESTIONS = [
  {
    question: 'Are the artworks free?',
    answer:
      'Yes. You can download each ready-made artwork for free and without an account. Only a new artwork that AI makes for you uses credits.',
  },
  {
    question: 'What do I need on Steam?',
    answer:
      'You need Steam level 10, because Steam gives you the first profile showcase at that level. Then add an Artwork Showcase or a Featured Artwork Showcase.',
  },
  {
    question: 'Which files do I get?',
    answer:
      'You get moving GIF files that fit. The Artwork Showcase uses a main piece of 506 × 800 pixels and a side piece of 100 × 800. Featured Artwork uses one piece of 630 × 945. Each file is below the 5 MB limit of Steam.',
  },
];
