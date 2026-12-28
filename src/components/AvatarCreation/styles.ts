import type { AvatarDescription, AvatarStyle } from '@/types/avatar';

/** The same styles, names and sequence as in the iOS app. */
export const AVATAR_STYLES: { value: AvatarStyle; label: string }[] = [
  { value: 'oilPainting', label: 'Painted' },
  { value: 'anime', label: 'Anime' },
  { value: 'toon', label: '3D toon' },
  { value: 'pixel', label: 'Pixel' },
  { value: 'darkFantasy', label: 'Dark fantasy' },
  { value: 'neon', label: 'Neon' },
];

export const styleLabel = (style: AvatarStyle) =>
  AVATAR_STYLES.find(({ value }) => value === style)?.label ?? style;

/** The descriptions for "Surprise me", the same as in the iOS app. */
export const SURPRISE_IDEAS: AvatarDescription[] = [
  {
    prompt: 'A werewolf in a red coat under a full moon',
    style: 'oilPainting',
  },
  { prompt: 'A winged demon over a burning city', style: 'darkFantasy' },
  { prompt: 'A girl with a red scarf in a neon city at dusk', style: 'anime' },
  { prompt: 'A battle mech with a glowing green core', style: 'toon' },
  { prompt: 'A punk vampire with a red mohawk', style: 'darkFantasy' },
  { prompt: 'A dapper gentleman with a golden mustache', style: 'oilPainting' },
  { prompt: 'A tiny astronaut cat floating among the stars', style: 'pixel' },
  { prompt: 'A cyber samurai with a glowing visor', style: 'neon' },
];
