import { useCallback, useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';

type ScaledPageProps = {
  width: number;
  height: number;
  maxWidth: number;
  label: string;
  children: ReactNode;
};

export default function ScaledPage({
  width,
  height,
  maxWidth,
  label,
  children,
}: Readonly<ScaledPageProps>) {
  const [scale, setScale] = useState(0);

  const observeWidth = useCallback(
    (element: HTMLDivElement) => {
      const observer = new ResizeObserver(([entry]) =>
        setScale(entry.contentRect.width / width),
      );
      observer.observe(element);
      return () => observer.disconnect();
    },
    [width],
  );

  return (
    <Box
      ref={observeWidth}
      role="img"
      aria-label={label}
      sx={(theme) => ({
        width: '100%',
        maxWidth,
        aspectRatio: `${width} / ${height}`,
        borderRadius: '14px',
        boxShadow: `0 0 0 1px ${theme.palette.surface.border}`,
        overflow: 'hidden',
        isolation: 'isolate',
      })}
    >
      <Box
        style={{ width, height, transform: `scale(${scale})` }}
        sx={{
          transformOrigin: 'top left',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
