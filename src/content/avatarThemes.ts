export type AvatarThemeId =
  | 'anime'
  | 'animals'
  | 'skulls'
  | 'horror'
  | 'fantasy'
  | 'warriors'
  | 'cyberpunk'
  | 'girls'
  | 'men'
  | 'funny'
  | 'cars';

export type AvatarTheme = {
  id: AvatarThemeId;
  label: string;
  title: string;
  description: string;
};

export const AVATAR_THEMES: AvatarTheme[] = [
  {
    id: 'anime',
    label: 'Anime',
    title: 'Anime avatars',
    description:
      'Anime girls and boys, swordsmen, mages and vampire hunters for your profile picture.',
  },
  {
    id: 'animals',
    label: 'Animals',
    title: 'Animal avatars',
    description:
      'Cats, foxes, bears, an owl with a pipe and a surfing dog for your profile picture.',
  },
  {
    id: 'skulls',
    label: 'Skulls',
    title: 'Skull avatars',
    description:
      'Burning skulls, skeletons and reapers for a dark profile picture.',
  },
  {
    id: 'horror',
    label: 'Horror',
    title: 'Horror avatars',
    description:
      'Vampires, clowns, zombies and demons for a scary profile picture.',
  },
  {
    id: 'fantasy',
    label: 'Fantasy',
    title: 'Fantasy avatars',
    description:
      'Wizards, kings, witches, knights and demons from fantasy worlds.',
  },
  {
    id: 'warriors',
    label: 'Warriors',
    title: 'Warrior avatars',
    description:
      'Knights, samurai, ninjas and vikings with swords and axes for your profile picture.',
  },
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    title: 'Cyberpunk avatars',
    description:
      'Androids, cyborgs, hackers and neon portraits for your profile picture.',
  },
  {
    id: 'girls',
    label: 'Girls',
    title: 'Girl avatars',
    description:
      'Drawn portraits of girls and women, from anime and comics to steampunk and fantasy.',
  },
  {
    id: 'men',
    label: 'Men',
    title: 'Male avatars',
    description:
      'Drawn portraits of men and boys, from kings and samurai to gentlemen and bikers.',
  },
  {
    id: 'funny',
    label: 'Funny',
    title: 'Funny avatars',
    description:
      'A troll with pizza, a gamer skeleton, a grumpy grandpa and other funny profile pictures.',
  },
  {
    id: 'cars',
    label: 'Cars and bikes',
    title: 'Car and motorcycle avatars',
    description:
      'Classic cars, street racers and motorcycles for your profile picture.',
  },
];
