import { useContext, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import type { SystemStyleObject } from '@mui/system';
import type { Theme } from '@mui/material/styles';

import {
  ExampleAvatarsContext,
  personName,
  type ExamplePerson,
} from '../exampleAvatars';
import { coverGradient, exampleColors } from './colors';

type Styles = SystemStyleObject<Theme>;

type BlockProps = {
  sx?: Styles;
  children?: ReactNode;
};

export function Row({ sx, children }: Readonly<BlockProps>) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', ...sx }}>{children}</Box>
  );
}

export function Column({ sx, children }: Readonly<BlockProps>) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0, ...sx }}>
      {children}
    </Box>
  );
}

export function ExamplePage({ sx, children }: Readonly<BlockProps>) {
  return (
    <Column
      sx={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        color: exampleColors.text,
        backgroundColor: exampleColors.background,
        lineHeight: 1.2,
        letterSpacing: 'normal',
        whiteSpace: 'nowrap',
        ...sx,
      }}
    >
      {children}
    </Column>
  );
}

type OnlineDot = {
  side: number;
  ring: number;
  background: string;
};

type ExampleAvatarProps = {
  person: ExamplePerson;
  side: number;
  dot?: OnlineDot;
};

export function ExampleAvatar({
  person,
  side,
  dot,
}: Readonly<ExampleAvatarProps>) {
  const { own, friends, borderRadius } = useContext(ExampleAvatarsContext);
  const src = person === 'own' ? own : friends[person];
  const dotOffset = dot ? side * 0.146 - dot.side / 2 - dot.ring : 0;

  return (
    <Box
      sx={{ position: 'relative', flexShrink: 0, width: side, height: side }}
    >
      <Box
        sx={{
          height: '100%',
          borderRadius,
          overflow: 'hidden',
          backgroundColor: exampleColors.emptyAvatar,
        }}
      >
        {src && (
          <Box
            component="img"
            src={src}
            alt=""
            draggable={false}
            sx={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        )}
      </Box>
      {dot && (
        <Box
          sx={{
            position: 'absolute',
            right: dotOffset,
            bottom: dotOffset,
            boxSizing: 'content-box',
            width: dot.side,
            height: dot.side,
            border: `${dot.ring}px solid ${dot.background}`,
            borderRadius: '50%',
            backgroundColor: exampleColors.online,
          }}
        />
      )}
    </Box>
  );
}

type PersonRowProps = ExampleAvatarProps & {
  detail?: string;
  sx?: Styles;
  nameSx?: Styles;
  detailSx?: Styles;
  children?: ReactNode;
};

export function PersonRow({
  person,
  side,
  dot,
  detail,
  sx,
  nameSx,
  detailSx,
  children,
}: Readonly<PersonRowProps>) {
  return (
    <Row sx={{ flexShrink: 0, ...sx }}>
      <ExampleAvatar person={person} side={side} dot={dot} />
      <Column sx={{ flexGrow: 1, gap: '2px' }}>
        <Box sx={nameSx}>{personName(person)}</Box>
        {detail && (
          <Box sx={{ color: exampleColors.secondaryText, ...detailSx }}>
            {detail}
          </Box>
        )}
      </Column>
      {children}
    </Row>
  );
}

type ExampleCoverProps = {
  index: number;
  sx?: Styles;
};

export function ExampleCover({ index, sx }: Readonly<ExampleCoverProps>) {
  return (
    <Box sx={{ flexShrink: 0, backgroundImage: coverGradient(index), ...sx }} />
  );
}

type ExampleBarProps = {
  progress: number;
  track: string;
  fill: string;
  sx?: Styles;
};

export function ExampleBar({
  progress,
  track,
  fill,
  sx,
}: Readonly<ExampleBarProps>) {
  return (
    <Box
      sx={{
        overflow: 'hidden',
        borderRadius: 999,
        backgroundColor: track,
        ...sx,
      }}
    >
      <Box
        sx={{
          width: `${progress * 100}%`,
          height: '100%',
          borderRadius: 999,
          backgroundColor: fill,
        }}
      />
    </Box>
  );
}
