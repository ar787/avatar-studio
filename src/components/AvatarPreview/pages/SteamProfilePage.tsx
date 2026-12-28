import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import HexagonIcon from '@mui/icons-material/Hexagon';

import { personName, type ExamplePerson } from '../exampleAvatars';
import { steamColors } from './colors';
import {
  Column,
  ExampleAvatar,
  ExampleBar,
  ExampleCover,
  ExamplePage,
  Row,
} from './parts';
import { SteamAvatar } from './SteamPages';

const games = [
  { hours: 214, progress: 0.7 },
  { hours: 38, progress: 0.35 },
  { hours: 12, progress: 0.5 },
  { hours: 4, progress: 0.2 },
];

const comments: { person: ExamplePerson; text: string }[] = [
  { person: 0, text: '+rep, good teammate' },
  { person: 'own', text: 'thanks, see you tonight' },
  { person: 1, text: 'nice new avatar' },
];

const counts = [
  { name: 'Games', count: 143 },
  { name: 'Screenshots', count: 9 },
  { name: 'Artwork', count: 2 },
  { name: 'Groups', count: 2 },
  { name: 'Friends', count: 37 },
];

const friends: ExamplePerson[] = [0, 1, 2];

export function SteamProfilePage() {
  return (
    <ExamplePage
      sx={{
        fontSize: 13,
        color: steamColors.text,
        backgroundColor: steamColors.panel,
      }}
    >
      <SteamHeader />
      <Row sx={{ alignItems: 'flex-start', gap: 1.5, px: 1.5, py: 2 }}>
        <Column sx={{ flexShrink: 0, gap: 1.5, width: 652 }}>
          <SteamBox title="Recent Activity">
            <Column sx={{ gap: '10px', p: '10px' }}>
              {games.map(({ hours, progress }, index) => (
                <Column
                  key={hours}
                  sx={{
                    gap: '10px',
                    p: '10px',
                    backgroundColor: 'rgba(0, 0, 0, 0.25)',
                  }}
                >
                  <Row sx={{ alignItems: 'flex-start', gap: '14px' }}>
                    <ExampleCover
                      index={index}
                      sx={{ width: 184, height: 69 }}
                    />
                    <Box
                      sx={{
                        width: 120,
                        height: 12,
                        mt: '6px',
                        borderRadius: 999,
                        backgroundColor: steamColors.placeholder,
                      }}
                    />
                    <Box sx={{ ml: 'auto', color: steamColors.secondaryText }}>
                      {hours} hrs on record
                    </Box>
                  </Row>
                  <Row sx={{ gap: 1.5 }}>
                    Achievement Progress
                    <ExampleBar
                      progress={progress}
                      track="rgba(0, 0, 0, 0.4)"
                      fill={steamColors.secondaryText}
                      sx={{ width: 360, height: 10 }}
                    />
                  </Row>
                </Column>
              ))}
            </Column>
          </SteamBox>
          <SteamBox title="Comments">
            <Column sx={{ gap: 2, p: 2, fontSize: 14 }}>
              {comments.map(({ person, text }) => (
                <Row key={person} sx={{ alignItems: 'flex-start', gap: 1.5 }}>
                  <SteamAvatar person={person} side={40} />
                  <Column sx={{ gap: 0.5 }}>
                    <Box sx={{ color: steamColors.online }}>
                      {personName(person)}
                    </Box>
                    <Box>{text}</Box>
                  </Column>
                </Row>
              ))}
            </Column>
          </SteamBox>
        </Column>
        <SteamSidebar />
      </Row>
    </ExamplePage>
  );
}

function SteamHeader() {
  return (
    <Row
      sx={{
        alignItems: 'flex-start',
        flexShrink: 0,
        height: 224,
        pt: '34px',
        pl: 3,
        pr: 1.5,
      }}
    >
      <Box sx={{ p: '2px', backgroundColor: steamColors.online }}>
        <ExampleAvatar person="own" side={162} />
      </Box>
      <Column sx={{ gap: '18px', pl: '36px' }}>
        <Row
          sx={{ height: 40, fontSize: 24, fontWeight: 300, color: '#ffffff' }}
        >
          {personName('own')}
        </Row>
        <Box>No information given.</Box>
      </Column>
      <Column sx={{ gap: '13px', width: 288, ml: 'auto' }}>
        <Row
          sx={{
            gap: '10px',
            height: 40,
            fontSize: 24,
            fontWeight: 300,
            color: '#ffffff',
          }}
        >
          Level
          <Row
            sx={{
              justifyContent: 'center',
              width: 32,
              height: 32,
              boxSizing: 'border-box',
              border: `2px solid ${steamColors.ring}`,
              borderRadius: '50%',
              fontSize: 16,
              fontWeight: 400,
            }}
          >
            12
          </Row>
        </Row>
        <Row
          sx={{
            gap: 1,
            height: 70,
            px: 0.5,
            borderRadius: '3px',
            backgroundColor: steamColors.box,
            fontSize: 12,
          }}
        >
          <HexagonIcon sx={{ fontSize: 62, color: steamColors.gold }} />
          <Column sx={{ gap: '2px' }}>
            <Box sx={{ color: '#ffffff' }}>Art Collector</Box>
            <Box sx={{ color: steamColors.secondaryText }}>300 XP</Box>
          </Column>
        </Row>
        <Row
          sx={{
            alignSelf: 'flex-start',
            height: 30,
            px: 1.5,
            borderRadius: '2px',
            backgroundColor: 'rgba(58, 70, 92, 0.6)',
            fontSize: 14,
          }}
        >
          Edit Profile
        </Row>
      </Column>
    </Row>
  );
}

function SteamSidebar() {
  return (
    <Column
      sx={{
        flexShrink: 0,
        gap: 0.5,
        width: 288,
        boxSizing: 'border-box',
        p: '10px',
        borderRadius: '3px',
        backgroundColor: steamColors.box,
      }}
    >
      <Box
        sx={{
          mb: 4,
          fontSize: 20,
          fontWeight: 300,
          color: steamColors.online,
        }}
      >
        Currently Online
      </Box>
      <SteamCount name="Badges" count={12} />
      <Row sx={{ ml: '-4px', mb: 1 }}>
        {[steamColors.gold, steamColors.online, steamColors.ring].map(
          (color) => (
            <HexagonIcon key={color} sx={{ fontSize: 54, color }} />
          ),
        )}
      </Row>
      {counts.map(({ name, count }) => (
        <SteamCount key={name} name={name} count={count} />
      ))}
      {friends.map((person) => (
        <Row key={person} sx={{ gap: '10px', pt: 0.5 }}>
          <Box sx={{ p: '2px', backgroundColor: steamColors.online }}>
            <ExampleAvatar person={person} side={24} />
          </Box>
          <Column>
            <Box sx={{ color: '#ffffff' }}>{personName(person)}</Box>
            <Box sx={{ fontSize: 11, color: steamColors.online }}>Online</Box>
          </Column>
        </Row>
      ))}
    </Column>
  );
}

type SteamCountProps = {
  name: string;
  count: number;
};

function SteamCount({ name, count }: Readonly<SteamCountProps>) {
  return (
    <Row sx={{ alignItems: 'baseline', gap: 1, fontSize: 14 }}>
      {name}
      <Box
        sx={{
          fontSize: 24,
          fontWeight: 300,
          color: steamColors.secondaryText,
        }}
      >
        {count}
      </Box>
    </Row>
  );
}

type SteamBoxProps = {
  title: string;
  children: ReactNode;
};

function SteamBox({ title, children }: Readonly<SteamBoxProps>) {
  return (
    <Column
      sx={{
        borderRadius: '3px',
        overflow: 'hidden',
        backgroundColor: steamColors.box,
      }}
    >
      <Row
        sx={{
          height: 40,
          px: '10px',
          backgroundColor: 'rgba(87, 203, 222, 0.2)',
          fontSize: 16,
          fontWeight: 300,
          color: '#ffffff',
        }}
      >
        {title}
      </Row>
      {children}
    </Column>
  );
}
