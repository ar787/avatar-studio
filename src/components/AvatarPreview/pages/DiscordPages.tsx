import { useContext } from 'react';
import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import PhoneIcon from '@mui/icons-material/Phone';
import SearchIcon from '@mui/icons-material/Search';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import VideocamIcon from '@mui/icons-material/Videocam';

import {
  ExampleAvatarsContext,
  personName,
  type ExamplePerson,
} from '../exampleAvatars';
import { exampleColors } from './colors';
import { Column, ExampleAvatar, ExamplePage, PersonRow, Row } from './parts';

const roundButton = {
  flexShrink: 0,
  justifyContent: 'center',
  width: 40,
  height: 40,
  borderRadius: '50%',
  backgroundColor: exampleColors.raised,
};

const aboutTitle = {
  fontSize: 12,
  fontWeight: 600,
  color: exampleColors.secondaryText,
};

export function DiscordProfilePage() {
  const { own } = useContext(ExampleAvatarsContext);

  return (
    <ExamplePage>
      <Box
        sx={{
          position: 'relative',
          flexShrink: 0,
          height: 120,
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          src={own}
          alt=""
          draggable={false}
          sx={{
            position: 'absolute',
            top: -100,
            left: -100,
            width: 'calc(100% + 200px)',
            height: 'calc(100% + 200px)',
            objectFit: 'cover',
            filter: 'blur(40px)',
          }}
        />
        <Row
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            justifyContent: 'center',
            width: 32,
            height: 32,
            borderRadius: '50%',
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
          }}
        >
          <MoreHorizIcon sx={{ fontSize: 22 }} />
        </Row>
      </Box>

      <Box
        sx={{
          position: 'relative',
          alignSelf: 'flex-start',
          mt: '-46px',
          ml: '10px',
          p: '6px',
          borderRadius: '50%',
          backgroundColor: exampleColors.background,
        }}
      >
        <ExampleAvatar
          person="own"
          side={80}
          dot={{ side: 16, ring: 6, background: exampleColors.background }}
        />
      </Box>

      <Column sx={{ gap: 2, px: 2, pt: 0.5 }}>
        <Column sx={{ gap: '2px' }}>
          <Box sx={{ fontSize: 24, fontWeight: 700 }}>{personName('own')}</Box>
          <Box sx={{ fontSize: 14 }}>{personName('own').toLowerCase()}</Box>
        </Column>
        <Row sx={{ gap: 1 }}>
          <Row
            sx={{
              flexGrow: 1,
              justifyContent: 'center',
              gap: 1,
              height: 40,
              borderRadius: 999,
              backgroundColor: '#4d4d4d',
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            <ChatBubbleIcon sx={{ fontSize: 17 }} />
            Message
          </Row>
          <Row sx={roundButton}>
            <PhoneIcon sx={{ fontSize: 20 }} />
          </Row>
          <Row sx={roundButton}>
            <VideocamIcon sx={{ fontSize: 22 }} />
          </Row>
        </Row>
        <Column
          sx={{
            gap: 0.5,
            p: 2,
            borderRadius: '16px',
            backgroundColor: exampleColors.raised,
            fontSize: 15,
          }}
        >
          <Box sx={aboutTitle}>About Me</Box>
          <Box>Late night games. Looking for a team.</Box>
          <Box sx={{ ...aboutTitle, pt: '10px' }}>Member Since</Box>
          <Box>Mar 4, 2021</Box>
        </Column>
      </Column>
    </ExamplePage>
  );
}

type DiscordMessageProps = {
  person: ExamplePerson;
  time: string;
  lines: string[];
};

export function DiscordChatPage() {
  return (
    <ExamplePage>
      <DiscordChannelBar />
      <Column sx={{ gap: 2, mt: 'auto', px: 2 }}>
        <DiscordMessage person={1} time="2:09 PM" lines={['who is online?']} />
        <DiscordMessage
          person={0}
          time="2:11 PM"
          lines={['that last round was wild']}
        />
        <DiscordMessage
          person="own"
          time="2:12 PM"
          lines={['gg, rematch?', 'I need five minutes first']}
        />
        <DiscordMessage person={1} time="2:12 PM" lines={['one more']} />
        <DiscordMessage
          person="own"
          time="2:14 PM"
          lines={['ready when you are']}
        />
      </Column>
      <Row
        sx={{
          flexShrink: 0,
          gap: '14px',
          height: 48,
          m: 2,
          px: 2,
          borderRadius: '24px',
          backgroundColor: exampleColors.raised,
          color: exampleColors.secondaryText,
          fontSize: 16,
        }}
      >
        <AddIcon sx={{ fontSize: 24 }} />
        <Box sx={{ flexGrow: 1 }}>Message #general</Box>
        <SentimentSatisfiedAltIcon sx={{ fontSize: 24 }} />
      </Row>
    </ExamplePage>
  );
}

function DiscordMessage({
  person,
  time,
  lines,
}: Readonly<DiscordMessageProps>) {
  return (
    <Row sx={{ alignItems: 'flex-start', gap: 1.5, fontSize: 16 }}>
      <ExampleAvatar person={person} side={40} />
      <Column sx={{ gap: '2px' }}>
        <Row sx={{ alignItems: 'baseline', gap: '6px' }}>
          <Box sx={{ fontWeight: 600 }}>{personName(person)}</Box>
          <Box sx={{ fontSize: 12, color: exampleColors.secondaryText }}>
            Today at {time}
          </Box>
        </Row>
        {lines.map((line) => (
          <Box key={line}>{line}</Box>
        ))}
      </Column>
    </Row>
  );
}

export function DiscordMembersPage() {
  return (
    <ExamplePage>
      <DiscordChannelBar />
      <DiscordSection title="Online — 4" />
      <DiscordMember person={0} activity="Playing a game" />
      <DiscordMember person="own" activity="Online" />
      <DiscordMember person={1} activity="Listening to music" />
      <DiscordMember person={2} activity="Online" />
      <DiscordSection title="Offline — 1" />
      <DiscordMember person={3} />
    </ExamplePage>
  );
}

function DiscordSection({ title }: Readonly<{ title: string }>) {
  return (
    <Row
      sx={{
        alignItems: 'flex-end',
        flexShrink: 0,
        height: 40,
        mb: 0.5,
        px: 2,
        fontSize: 13,
        fontWeight: 600,
        color: exampleColors.secondaryText,
      }}
    >
      {title}
    </Row>
  );
}

type DiscordMemberProps = {
  person: ExamplePerson;
  activity?: string;
};

function DiscordMember({ person, activity }: Readonly<DiscordMemberProps>) {
  const dot = { side: 10, ring: 3, background: exampleColors.background };

  return (
    <PersonRow
      person={person}
      side={32}
      dot={activity ? dot : undefined}
      detail={activity}
      sx={{ gap: 1.5, height: 56, px: 2, opacity: activity ? 1 : 0.4 }}
      nameSx={{ fontSize: 16, fontWeight: 500 }}
      detailSx={{ fontSize: 13 }}
    />
  );
}

function DiscordChannelBar() {
  return (
    <Row
      sx={{
        flexShrink: 0,
        gap: 2,
        height: 60,
        px: 2,
        borderBottom: `1px solid ${exampleColors.line}`,
      }}
    >
      <ArrowBackIcon sx={{ fontSize: 24 }} />
      <Column sx={{ flexGrow: 1, gap: '1px' }}>
        <Box sx={{ fontSize: 17, fontWeight: 600 }}># general</Box>
        <Row
          sx={{
            gap: '5px',
            fontSize: 13,
            color: exampleColors.secondaryText,
          }}
        >
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              backgroundColor: exampleColors.online,
            }}
          />
          4 Online
        </Row>
      </Column>
      <SearchIcon sx={{ fontSize: 24 }} />
    </Row>
  );
}
