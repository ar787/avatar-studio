import { keyframes } from '@mui/material/styles';

const move = keyframes({
  from: { backgroundPosition: '150% 0' },
  to: { backgroundPosition: '-50% 0' },
});

export const shimmer = {
  backgroundImage:
    'linear-gradient(110deg, transparent 35%, rgba(255, 255, 255, 0.08) 50%, transparent 65%)',
  backgroundSize: '200% 100%',
  animation: `${move} 1.75s linear infinite`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
};
