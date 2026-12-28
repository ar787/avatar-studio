import Box from '@mui/material/Box';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';

import { personName, type ExamplePerson } from '../exampleAvatars';
import { steamColors } from './colors';
import { Column, ExampleAvatar, ExamplePage, Row } from './parts';

type SteamAvatarProps = {
  person: ExamplePerson;
  side: number;
  isOnline?: boolean;
};

export function SteamAvatar({
  person,
  side,
  isOnline = true,
}: Readonly<SteamAvatarProps>) {
  return (
    <Row sx={{ flexShrink: 0, gap: '1px' }}>
      <ExampleAvatar person={person} side={side} />
      <Box
        sx={{
          width: 2,
          height: side,
          backgroundColor: isOnline
            ? steamColors.online
            : steamColors.secondaryText,
        }}
      />
    </Row>
  );
}

const steamPage = {
  color: steamColors.text,
  backgroundColor: steamColors.panel,
};

export function SteamChatPage() {
  return (
    <ExamplePage sx={steamPage}>
      <Row
        sx={{
          flexShrink: 0,
          gap: '10px',
          height: 56,
          px: '14px',
          backgroundColor: steamColors.box,
        }}
      >
        <SteamAvatar person="own" side={32} />
        <Column sx={{ flexGrow: 1, gap: '1px', color: steamColors.online }}>
          <Box sx={{ fontSize: 15, fontWeight: 500 }}>{personName('own')}</Box>
          <Box sx={{ fontSize: 12, opacity: 0.7 }}>Online</Box>
        </Column>
        <CloseIcon sx={{ fontSize: 20 }} />
      </Row>

      <Column sx={{ gap: '18px', mt: 'auto', px: '14px' }}>
        <SteamMessage
          person={0}
          time="8:40 PM"
          lines={['that last round was wild', 'we almost lost it']}
        />
        <SteamMessage person="own" time="8:41 PM" lines={['gg, rematch?']} />
        <SteamMessage person={0} time="8:42 PM" lines={['one more']} />
        <SteamMessage
          person="own"
          time="8:42 PM"
          lines={['same team as before', 'I invite you now']}
        />
        <SteamMessage
          person={0}
          time="8:43 PM"
          lines={['ok, starting the game']}
        />
      </Column>

      <Row sx={{ gap: '10px', p: '14px' }}>
        <Box
          sx={{
            flexGrow: 1,
            height: 40,
            borderRadius: '3px',
            backgroundColor: 'rgba(0, 0, 0, 0.35)',
          }}
        />
        <Row
          sx={{
            justifyContent: 'center',
            width: 40,
            height: 40,
            borderRadius: '3px',
            backgroundColor: steamColors.placeholder,
          }}
        >
          <SendIcon sx={{ fontSize: 20 }} />
        </Row>
      </Row>
    </ExamplePage>
  );
}

type SteamMessageProps = {
  person: ExamplePerson;
  time: string;
  lines: string[];
};

function SteamMessage({ person, time, lines }: Readonly<SteamMessageProps>) {
  return (
    <Row sx={{ alignItems: 'flex-start', gap: '10px', fontSize: 14 }}>
      <SteamAvatar person={person} side={32} />
      <Column sx={{ gap: '2px' }}>
        <Row sx={{ alignItems: 'baseline', gap: 1 }}>
          <Box sx={{ fontWeight: 500, color: steamColors.online }}>
            {personName(person)}
          </Box>
          <Box sx={{ fontSize: 11, color: steamColors.secondaryText }}>
            {time}
          </Box>
        </Row>
        {lines.map((line) => (
          <Box key={line}>{line}</Box>
        ))}
      </Column>
    </Row>
  );
}

export function SteamFriendsPage() {
  return (
    <ExamplePage sx={steamPage}>
      <Row
        sx={{
          flexShrink: 0,
          gap: 1.5,
          height: 80,
          px: '14px',
          backgroundColor: steamColors.box,
        }}
      >
        <SteamAvatar person={0} side={48} />
        <Column sx={{ gap: '2px', color: steamColors.online }}>
          <Box sx={{ fontSize: 18 }}>{personName(0)}</Box>
          <Box sx={{ fontSize: 13 }}>Online</Box>
        </Column>
      </Row>
      <SteamFriendsSection title="Online Friends (4)" />
      <SteamFriend person={1} />
      <SteamFriend person="own" />
      <SteamFriend person={2} />
      <SteamFriend person={3} />
      <SteamFriendsSection title="Offline (1)" />
      <SteamFriend person={4} isOnline={false} />
    </ExamplePage>
  );
}

function SteamFriendsSection({ title }: Readonly<{ title: string }>) {
  return (
    <Row
      sx={{
        flexShrink: 0,
        height: 38,
        px: '14px',
        fontSize: 13,
        color: steamColors.secondaryText,
      }}
    >
      {title}
    </Row>
  );
}

type SteamFriendProps = {
  person: ExamplePerson;
  isOnline?: boolean;
};

function SteamFriend({ person, isOnline = true }: Readonly<SteamFriendProps>) {
  return (
    <Row
      sx={{
        flexShrink: 0,
        gap: '10px',
        height: 52,
        px: '14px',
        opacity: isOnline ? 1 : 0.6,
        color: isOnline ? steamColors.online : steamColors.secondaryText,
      }}
    >
      <SteamAvatar person={person} side={32} isOnline={isOnline} />
      <Column sx={{ gap: '1px' }}>
        <Box sx={{ fontSize: 15, fontWeight: 500 }}>{personName(person)}</Box>
        <Box sx={{ fontSize: 12, opacity: 0.75 }}>
          {isOnline ? 'Online' : 'Last online 3 hours ago'}
        </Box>
      </Column>
    </Row>
  );
}
