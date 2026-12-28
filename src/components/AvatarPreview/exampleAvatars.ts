import { createContext } from 'react';

export type ExampleAvatars = {
  own: string;
  friends: string[];
  borderRadius: string;
};

export type ExamplePerson = 'own' | 0 | 1 | 2 | 3 | 4;

export const ExampleAvatarsContext = createContext<ExampleAvatars>({
  own: '',
  friends: [],
  borderRadius: '50%',
});

const FRIEND_NAMES = [
  'nightbyte',
  'roadside',
  'ashwalker',
  'pixelmoss',
  'lowtide',
];

export const FRIEND_COUNT = FRIEND_NAMES.length;

export const personName = (person: ExamplePerson) =>
  person === 'own' ? 'YourName' : FRIEND_NAMES[person];
