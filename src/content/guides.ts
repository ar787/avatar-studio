import type { AvatarThemeId } from './avatarThemes';

export type GuideSection = {
  title: string;
  steps?: string[];
  text?: string;
};

export type Guide = {
  slug: string;
  name: string;
  title: string;
  description: string;
  facts: [label: string, value: string][];
  sections: GuideSection[];
  questions: { question: string; answer: string }[];
  source?: { label: string; url: string };
  pictures: AvatarThemeId | 'artworks';
};

export const GUIDES_CHECKED_ON = '2026-12-30';

const OUR_SIZE =
  '512 × 512 pixels for ready-made avatars, 1024 × 1024 for avatars that you create';

export const GUIDES: Guide[] = [
  {
    slug: 'discord-avatar',
    name: 'Discord avatar',
    title: 'How to change your Discord avatar',
    description:
      'Change your Discord avatar on a computer or a phone, see which file types work, and download a free avatar.',
    facts: [
      ['Shape', 'Circle, so keep the face in the center'],
      ['File types', 'JPG or PNG. A GIF needs Discord Nitro'],
      ['Our avatars', OUR_SIZE],
    ],
    sections: [
      {
        title: 'On a computer',
        steps: [
          'Click the gear at the bottom left to open User Settings.',
          'Open Profiles and click Change Avatar.',
          'Upload your picture, move or zoom it, and click Apply.',
          'Click Save Changes.',
        ],
      },
      {
        title: 'On a phone',
        steps: [
          'Tap your avatar at the bottom right.',
          'Tap Edit Profile, then tap your avatar.',
          'Choose the picture and save the change.',
        ],
      },
    ],
    questions: [
      {
        question: 'Can I use a moving avatar on Discord?',
        answer:
          'Yes, if you have Discord Nitro. Without Nitro, use a still picture.',
      },
      {
        question: 'Can I have a different avatar on each server?',
        answer:
          'Yes, but Discord gives this option only to Nitro members. Open Profiles, then the profile for that server.',
      },
    ],
    source: {
      label: 'Discord Help Center',
      url: 'https://support.discord.com/hc/en-us/articles/4403147417623-Custom-Profiles',
    },
    pictures: 'anime',
  },
  {
    slug: 'steam-avatar',
    name: 'Steam avatar',
    title: 'How to change your Steam avatar',
    description:
      'Upload your own Steam avatar in a few clicks. Steam needs a square picture of at least 184 × 184 pixels.',
    facts: [
      ['Shape', 'Square'],
      ['Smallest size', '184 × 184 pixels'],
      ['Our avatars', OUR_SIZE],
    ],
    sections: [
      {
        title: 'Upload your avatar',
        steps: [
          'In Steam, click your name at the top and choose View Profile.',
          'Click Edit Profile and open Avatar.',
          'Click Upload Your Avatar and choose the picture.',
          'Set the crop and click Save.',
        ],
      },
      {
        title: 'Small sizes matter',
        text: 'Friends see your avatar at 32 or 64 pixels in the friends list and in chat. Choose a picture with one clear shape and strong contrast. Our preview shows each avatar in a Steam profile, a chat and a friends list before you download it.',
      },
    ],
    questions: [
      {
        question: 'Do I need a Steam level for an avatar?',
        answer:
          'No. Each account can change its avatar. Only profile showcases, such as the Artwork Showcase, need level 10.',
      },
    ],
    pictures: 'warriors',
  },
  {
    slug: 'steam-artwork',
    name: 'Steam artwork',
    title: 'How to add animated artwork to your Steam profile',
    description:
      'Sizes and steps for the Steam Artwork Showcase and the Featured Artwork Showcase, with free animated artworks.',
    facts: [
      ['Steam level', '10 or higher, to get a profile showcase'],
      [
        'Artwork Showcase',
        'Main piece 506 × 800 pixels and side piece 100 × 800',
      ],
      ['Featured Artwork', 'One piece of 630 × 945 pixels'],
      ['Largest file', '5 MB for each file'],
      ['File type', 'GIF for moving art'],
    ],
    sections: [
      {
        title: 'Artwork Showcase with two pieces',
        steps: [
          'Open an artwork on our site and click Download both files.',
          'On a computer, open Artwork on your Steam profile and choose Upload Artwork.',
          'Upload both files, each as its own artwork.',
          'In Edit Profile, add an Artwork Showcase and pick the main piece first.',
        ],
      },
      {
        title: 'Featured Artwork with one piece',
        steps: [
          'Open an artwork, choose Featured Artwork and click Download the file.',
          'On a computer, open Artwork on your Steam profile and choose Upload Artwork.',
          'Upload the file and publish it.',
          'In Edit Profile, add a Featured Artwork Showcase and pick the file.',
        ],
      },
    ],
    questions: [
      {
        question: 'Why does the artwork have two pieces?',
        answer:
          'The Artwork Showcase shows one large picture and a narrow column next to it. We cut each artwork to fit both places, so the two files look like one picture.',
      },
      {
        question: 'Does Steam cut off the height?',
        answer:
          "Steam can shorten tall art when you upload it. Some people edit the upload page in their browser to keep the full height. Steam doesn't support that, so we can't do it for you.",
      },
    ],
    pictures: 'artworks',
  },
  {
    slug: 'xbox-gamerpic',
    name: 'Xbox gamerpic',
    title: 'How to set a custom Xbox gamerpic',
    description:
      'Use your own picture as an Xbox gamerpic, from a phone or a USB drive. See the sizes that work and download a free picture.',
    facts: [
      ['Shape', 'Circle'],
      [
        'Good size',
        '512 × 512 pixels or more, because smaller pictures can be blurry',
      ],
      ['Largest file', '25 MB and 6,000 pixels'],
      ['File types', 'JPG or PNG'],
      ['Our avatars', OUR_SIZE],
    ],
    sections: [
      {
        title: 'In the Xbox app on a phone',
        steps: [
          'Select your gamerpic to open the Profile tab.',
          'Select the edit icon next to your gamerpic.',
          'Select the photo library icon and choose the picture.',
          'Move the circle to crop the picture and select Upload.',
        ],
      },
      {
        title: 'On the console',
        steps: [
          'Copy the picture to a USB drive and connect it to the console.',
          'Press the Xbox button, go to Profile & system, select your profile and then My profile.',
          'Select Customize profile, then Change gamerpic.',
          'Select Create or upload a gamerpic, then Upload an image.',
          'Choose the file on the USB drive and select Upload.',
        ],
      },
    ],
    questions: [
      {
        question: 'Why does my new gamerpic not show?',
        answer:
          'Microsoft checks each custom picture first, and this can take some time. If the picture is refused, your last gamerpic comes back.',
      },
      {
        question: 'Can a child account use a custom gamerpic?',
        answer: 'No. Custom pictures are only for adult Microsoft accounts.',
      },
    ],
    source: {
      label: 'Xbox Support',
      url: 'https://support.xbox.com/en-US/help/account-profile/profile/change-gamerpic-on-xbox-one',
    },
    pictures: 'cyberpunk',
  },
  {
    slug: 'playstation-avatar',
    name: 'PlayStation avatar',
    title: 'PlayStation avatar and profile picture',
    description:
      'PlayStation has an avatar and a profile picture. Learn which one you can upload yourself, and how to do it.',
    facts: [
      ['Avatar', 'Only from the list of Sony, and all players see it'],
      [
        'Profile picture',
        'Your own file, and your privacy settings decide who sees it',
      ],
      ['Shape on PS5', 'Circle'],
      ['Our avatars', OUR_SIZE],
    ],
    sections: [
      {
        title: 'In the PlayStation App',
        steps: [
          'Tap your avatar to open your profile.',
          'Tap Edit Profile, then Profile Picture.',
          'Tap Change Picture and choose the file.',
          'Set the crop and save.',
        ],
      },
      {
        title: 'On the website of PlayStation',
        steps: [
          'Sign in on playstation.com and open Account Settings.',
          'Open Profile and find Profile Picture.',
          'Click Edit, then Change Picture, and choose the file.',
        ],
      },
    ],
    questions: [
      {
        question: 'Can I upload my own PlayStation avatar?',
        answer:
          'No. Sony lets you choose an avatar only from its own list. But you can upload a profile picture, and your privacy settings decide who sees it.',
      },
    ],
    source: {
      label: 'PlayStation Support',
      url: 'https://www.playstation.com/en-us/support/account/privacy-settings-psn/',
    },
    pictures: 'fantasy',
  },
  {
    slug: 'twitch-avatar',
    name: 'Twitch profile picture',
    title: 'How to change your Twitch profile picture',
    description:
      'Set a new Twitch profile picture, see the file types and the size limit, and download a free picture.',
    facts: [
      ['Shape', 'Circle'],
      ['Size', '256 × 256 pixels'],
      ['File types', 'JPG, PNG or GIF, up to 10 MB'],
      ['Our avatars', OUR_SIZE],
    ],
    sections: [
      {
        title: 'On a computer',
        steps: [
          'Click your picture at the top right and choose Settings.',
          'In Profile, click Update Profile Picture.',
          'Click Upload Photo and choose the file.',
          'Set the crop and click Save.',
        ],
      },
      {
        title: 'Choose a picture that works small',
        text: 'Viewers see your picture at about 30 to 50 pixels in the list of channels. One face or one symbol with a dark background is easier to see than a full scene.',
      },
    ],
    questions: [
      {
        question: 'Is a 512 × 512 picture too large for Twitch?',
        answer:
          'No. Twitch makes it smaller for you. The file must be below 10 MB, and our ready-made avatars are much smaller than that.',
      },
    ],
    source: {
      label: 'Twitch Help',
      url: 'https://help.twitch.tv/s/article/twitch-account-settings',
    },
    pictures: 'funny',
  },
];
