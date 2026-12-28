import type { AvatarDescription } from '@/types/avatar';

export const MOTIONS = [
  { name: 'Smoke drifts', sentence: 'Smoke drifts slowly.' },
  { name: 'Hair in the wind', sentence: 'The hair moves in the wind.' },
  { name: 'Eyes glow', sentence: 'The eyes glow, then fade.' },
  { name: 'Rain falls', sentence: 'Rain falls.' },
  { name: 'Fire flickers', sentence: 'The fire flickers.' },
];

export const ARTWORK_IDEAS: AvatarDescription[] = [
  {
    prompt:
      'A reaper kneeling with a red crystal staff. Blue smoke swirls around the cloak.',
    style: 'darkFantasy',
  },
  {
    prompt:
      'A rider in a glowing helmet on a wet street at night. The neon signs flicker.',
    style: 'neon',
  },
  {
    prompt:
      'A cloaked figure on a red hill under the stars. The grass moves in the wind.',
    style: 'anime',
  },
  {
    prompt: 'A dragon asleep on a hill of gold. Smoke rises from its nose.',
    style: 'oilPainting',
  },
  {
    prompt:
      'A knight at a campfire in a dark forest. The fire flickers and sparks rise.',
    style: 'pixel',
  },
];

export const AVATAR_SCENES = [
  'On a rooftop above a sleeping city. The clouds move slowly.',
  'Walking out of the smoke. The coat moves in the wind.',
  'In a dark forest at night. Fireflies move slowly around.',
];

export const addMotion = (prompt: string, sentence: string) => {
  const text = prompt.trim();
  if (text === '') return sentence;
  if (text.includes(sentence)) return prompt;
  return `${text}${/\p{P}$/u.test(text) ? '' : '.'} ${sentence}`;
};
