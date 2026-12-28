import Box from '@mui/material/Box';
import SportsEsportsIcon from '@mui/icons-material/SportsEsportsOutlined';

import { personName, type ExamplePerson } from '../exampleAvatars';
import { exampleColors } from './colors';
import {
  Column,
  ExampleAvatar,
  ExampleCover,
  ExamplePage,
  PersonRow,
  Row,
} from './parts';

const chat: { person: ExamplePerson; color: string; text: string }[] = [
  { person: 0, color: '#ff9f0a', text: 'what a play' },
  { person: 1, color: '#63e6e2', text: 'someone clip this' },
  { person: 2, color: '#ff375f', text: 'new avatar?' },
];

export function TwitchChannelPage() {
  return (
    <ExamplePage sx={{ backgroundColor: '#0f0f0f' }}>
      <Box sx={{ position: 'relative', flexShrink: 0 }}>
        <ExampleCover index={0} sx={{ height: 219 }} />
        <Row
          sx={{
            position: 'absolute',
            inset: 0,
            justifyContent: 'center',
            color: 'rgba(255, 255, 255, 0.25)',
          }}
        >
          <SportsEsportsIcon sx={{ fontSize: 88 }} />
        </Row>
        <Row
          sx={{
            position: 'absolute',
            left: 12,
            bottom: 12,
            gap: '6px',
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          <LiveDot />
          2:24:14
        </Row>
      </Box>

      <Row sx={{ alignItems: 'flex-start', gap: 1.5, p: 1.5 }}>
        <ExampleAvatar person="own" side={40} />
        <Column sx={{ flexGrow: 1, gap: '3px' }}>
          <Box sx={{ fontSize: 16, fontWeight: 700 }}>{personName('own')}</Box>
          <Box sx={{ fontSize: 14, color: exampleColors.secondaryText }}>
            late night games
          </Box>
          <Row sx={{ gap: '6px', mt: 0.5 }}>
            {['English', 'Chill'].map((tag) => (
              <Row
                key={tag}
                sx={{
                  height: 20,
                  px: 1,
                  borderRadius: 999,
                  backgroundColor: exampleColors.raised,
                  fontSize: 12,
                  fontWeight: 600,
                  color: exampleColors.secondaryText,
                }}
              >
                {tag}
              </Row>
            ))}
          </Row>
        </Column>
        <Row
          sx={{
            height: 38,
            px: '18px',
            borderRadius: '6px',
            backgroundColor: '#4d4d4d',
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          Follow
        </Row>
      </Row>

      <Row
        sx={{
          flexShrink: 0,
          height: 36,
          px: 1.5,
          borderBottom: `1px solid ${exampleColors.line}`,
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        CHAT
      </Row>
      <Column sx={{ gap: '11px', p: 1.5, fontSize: 14 }}>
        {chat.map(({ person, color, text }) => (
          <Row key={person} sx={{ gap: '5px' }}>
            <Box sx={{ fontWeight: 600, color }}>{personName(person)}:</Box>
            {text}
          </Row>
        ))}
      </Column>
    </ExamplePage>
  );
}

export function TwitchFollowingPage() {
  return (
    <ExamplePage
      sx={{
        boxSizing: 'border-box',
        pt: 1,
        px: '14px',
        backgroundColor: '#171717',
      }}
    >
      <TwitchSection title="Live Channels" />
      <TwitchChannel person={0} category="Just Chatting" viewers="14.6K" />
      <TwitchChannel person="own" category="Late Night Games" viewers="5.8K" />
      <TwitchChannel person={1} category="Music" viewers="2.4K" />
      <TwitchChannel person={2} category="Food & Drink" viewers="465" />
      <TwitchSection title="Offline" />
      <Box sx={{ filter: 'grayscale(1)' }}>
        <PersonRow
          person={3}
          side={25}
          sx={{ gap: '10px', height: 48 }}
          nameSx={{ fontSize: 16, fontWeight: 600 }}
        />
      </Box>
    </ExamplePage>
  );
}

function TwitchSection({ title }: Readonly<{ title: string }>) {
  return (
    <Row
      sx={{
        flexShrink: 0,
        height: 52,
        fontSize: 16,
        fontWeight: 600,
        color: '#cccccc',
      }}
    >
      {title}
    </Row>
  );
}

type TwitchChannelProps = {
  person: ExamplePerson;
  category: string;
  viewers: string;
};

function TwitchChannel({
  person,
  category,
  viewers,
}: Readonly<TwitchChannelProps>) {
  return (
    <PersonRow
      person={person}
      side={45}
      detail={category}
      sx={{ gap: '10px', height: 62 }}
      nameSx={{ fontSize: 17, fontWeight: 600 }}
      detailSx={{ fontSize: 15 }}
    >
      <Row sx={{ gap: '5px', fontSize: 15 }}>
        <LiveDot />
        {viewers}
      </Row>
    </PersonRow>
  );
}

function LiveDot() {
  return (
    <Box
      sx={{
        width: 9,
        height: 9,
        borderRadius: '50%',
        backgroundColor: exampleColors.live,
      }}
    />
  );
}
