import Box from '@mui/material/Box';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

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

const tabs = ['Overview', 'Games', 'Friends', 'Shared'];
const trophies = [6, 48, 173, 902];

export function PlayStationProfilePage() {
  return (
    <ExamplePage
      sx={{
        boxSizing: 'border-box',
        pt: '95px',
        pl: '170px',
        backgroundColor: '#1f1f1f',
      }}
    >
      <Row sx={{ gap: '34px' }}>
        <ExampleAvatar
          person="own"
          side={160}
          dot={{ side: 24, ring: 0, background: 'transparent' }}
        />
        <Column sx={{ gap: '10px' }}>
          <Box sx={{ fontSize: 44, fontWeight: 300 }}>{personName('own')}</Box>
          <Row sx={{ gap: '18px', fontSize: 26 }}>
            <Box sx={{ fontStyle: 'italic' }}>
              {personName('own').toLowerCase()}
            </Box>
            <Box
              sx={{
                width: 2,
                height: 22,
                backgroundColor: exampleColors.secondaryText,
              }}
            />
            <Box sx={{ color: exampleColors.secondaryText }}>Online</Box>
          </Row>
        </Column>
      </Row>

      <Row sx={{ gap: 8, mt: '76px', fontSize: 31 }}>
        {tabs.map((tab, index) => (
          <Box key={tab} sx={{ color: index === 0 ? undefined : '#808080' }}>
            {tab}
          </Box>
        ))}
      </Row>

      <Row
        sx={{
          alignSelf: 'flex-start',
          flexShrink: 0,
          gap: 5,
          height: 180,
          mt: 7,
          px: 5,
          borderRadius: '14px',
          backgroundColor: 'rgba(255, 255, 255, 0.07)',
          fontSize: 34,
          fontWeight: 300,
        }}
      >
        <EmojiEventsIcon sx={{ fontSize: 88, color: '#b3b3b3' }} />
        <Column sx={{ gap: 1 }}>
          <Box
            sx={{
              fontSize: 26,
              fontWeight: 400,
              color: exampleColors.secondaryText,
            }}
          >
            Trophy Level
          </Box>
          <Box sx={{ fontSize: 50 }}>214</Box>
        </Column>
        {trophies.map((count) => (
          <Box key={count}>{count}</Box>
        ))}
      </Row>

      <Box sx={{ mt: 7, fontSize: 31, fontWeight: 300 }}>Recently Played</Box>
      <Row sx={{ gap: 3, mt: 3 }}>
        {[0, 1, 2, 3].map((index) => (
          <ExampleCover
            key={index}
            index={index}
            sx={{ width: 250, height: 250, borderRadius: '14px' }}
          />
        ))}
      </Row>
    </ExamplePage>
  );
}

const lightPage = { color: '#000000', backgroundColor: '#ffffff' };

const bubble = {
  px: 2,
  py: '10px',
  borderRadius: '14px',
  fontSize: 16,
  whiteSpace: 'pre-line',
};

export function PlayStationChatPage() {
  return (
    <ExamplePage sx={lightPage}>
      <Row
        sx={{
          flexShrink: 0,
          gap: 2,
          height: 56,
          px: 2.5,
          borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
        }}
      >
        <ArrowBackIosNewIcon sx={{ fontSize: 20 }} />
        <Box sx={{ flexGrow: 1, fontSize: 17, fontWeight: 500 }}>
          {personName('own')}
        </Box>
        <MoreHorizIcon sx={{ fontSize: 26 }} />
      </Row>

      <Column sx={{ gap: '18px', mt: 'auto', px: 2.5 }}>
        <SentMessage text="that last round was wild" />
        <ReceivedMessage text="Hey! gg, rematch?" />
        <SentMessage text="one more" />
        <ReceivedMessage
          text={'Same team as before.\nI start the party now.'}
        />
        <SentMessage text="Ok, I am ready" />
      </Column>

      <Row
        sx={{
          flexShrink: 0,
          height: 44,
          m: 2.5,
          px: '18px',
          borderRadius: 999,
          backgroundColor: '#ededed',
          fontSize: 16,
          color: '#737373',
        }}
      >
        Message
      </Row>
    </ExamplePage>
  );
}

function ReceivedMessage({ text }: Readonly<{ text: string }>) {
  return (
    <Row sx={{ alignItems: 'flex-end', gap: '6px' }}>
      <ExampleAvatar
        person="own"
        side={36}
        dot={{ side: 9, ring: 1, background: '#ffffff' }}
      />
      <Box sx={{ ...bubble, backgroundColor: '#d9d9d9' }}>{text}</Box>
    </Row>
  );
}

function SentMessage({ text }: Readonly<{ text: string }>) {
  return (
    <Box
      sx={{
        ...bubble,
        alignSelf: 'flex-end',
        color: '#ffffff',
        backgroundColor: '#4d4d4d',
      }}
    >
      {text}
    </Box>
  );
}

export function PlayStationFriendsPage() {
  return (
    <ExamplePage
      sx={{ ...lightPage, boxSizing: 'border-box', pt: 2.5, px: '26px' }}
    >
      <Box sx={{ fontSize: 28, fontWeight: 300 }}>Social</Box>
      <Row
        sx={{
          alignSelf: 'flex-start',
          mt: '10px',
          p: 0.5,
          borderRadius: 999,
          backgroundColor: '#f0f0f0',
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        <Box sx={{ px: 2 }}>Chats</Box>
        <Row
          sx={{
            height: 30,
            px: 2,
            borderRadius: 999,
            backgroundColor: '#d1d1d1',
          }}
        >
          Friends
        </Row>
      </Row>
      <PlayStationSection title="Online" />
      <PlayStationFriend person={1} status="Playing a game" isOnline />
      <PlayStationFriend person="own" status="Online" isOnline />
      <PlayStationFriend person={2} status="Online" isOnline />
      <PlayStationSection title="Offline" />
      <PlayStationFriend person={3} status="Last online 3 hours ago" />
    </ExamplePage>
  );
}

function PlayStationSection({ title }: Readonly<{ title: string }>) {
  return (
    <Box sx={{ pt: 2, pb: 0.5, fontSize: 17, fontWeight: 300 }}>{title}</Box>
  );
}

type PlayStationFriendProps = {
  person: ExamplePerson;
  status: string;
  isOnline?: boolean;
};

function PlayStationFriend({
  person,
  status,
  isOnline = false,
}: Readonly<PlayStationFriendProps>) {
  const dot = { side: 9, ring: 2, background: '#ffffff' };

  return (
    <PersonRow
      person={person}
      side={44}
      dot={isOnline ? dot : undefined}
      detail={status}
      sx={{ gap: '10px', height: 62 }}
      nameSx={{ fontSize: 15 }}
      detailSx={{ fontSize: 13, color: '#666666' }}
    />
  );
}
