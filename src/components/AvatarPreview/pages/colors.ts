export const exampleColors = {
  background: '#1c1c1c',
  raised: '#2e2e2e',
  text: '#f2f2f2',
  secondaryText: '#a1a1a1',
  line: 'rgba(255, 255, 255, 0.1)',
  online: '#40ab66',
  live: '#e63333',
  emptyAvatar: '#737373',
};

export const steamColors = {
  panel: '#1a1d2a',
  text: '#c4c4c4',
  secondaryText: '#8f98a0',
  placeholder: '#3a465c',
  online: '#57cbde',
  ring: '#c02942',
  gold: '#c98f3f',
  box: 'rgba(0, 0, 0, 0.3)',
};

const covers = [
  ['#5c709e', '#212945'],
  ['#a8735c', '#45262e'],
  ['#5c8c80', '#1a3338'],
  ['#8c6e99', '#302445'],
];

export const coverGradient = (index: number) =>
  `linear-gradient(to bottom right, ${covers[index].join(', ')})`;
