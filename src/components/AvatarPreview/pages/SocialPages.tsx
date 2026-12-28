import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import SendIcon from '@mui/icons-material/SendOutlined';

import { personName, type ExamplePerson } from '../exampleAvatars';
import { exampleColors } from './colors';
import { Column, ExampleAvatar, ExampleCover, ExamplePage, Row } from './parts';

const socialPage = { backgroundColor: '#0a0a0a' };

const counts = [
  { name: 'posts', count: '48' },
  { name: 'followers', count: '1,204' },
  { name: 'following', count: '312' },
];

export function SocialProfilePage() {
  return (
    <ExamplePage sx={socialPage}>
      <Row
        sx={{
          flexShrink: 0,
          justifyContent: 'space-between',
          height: 44,
          px: 2,
        }}
      >
        <ArrowBackIosNewIcon sx={{ fontSize: 20 }} />
        <Box sx={{ fontSize: 16, fontWeight: 700 }}>
          {personName('own').toLowerCase()}
        </Box>
        <MoreHorizIcon sx={{ fontSize: 26, mr: '-6px' }} />
      </Row>

      <Column sx={{ px: 2, fontSize: 14 }}>
        <Row sx={{ mt: 1 }}>
          <ExampleAvatar person="own" side={86} />
          {counts.map(({ name, count }) => (
            <Column
              key={name}
              sx={{ flex: 1, alignItems: 'center', gap: '2px' }}
            >
              <Box sx={{ fontSize: 17, fontWeight: 600 }}>{count}</Box>
              <Box sx={{ fontSize: 13 }}>{name}</Box>
            </Column>
          ))}
        </Row>
        <Box sx={{ mt: 1.5, fontWeight: 600 }}>{personName('own')}</Box>
        <Box sx={{ mt: '2px' }}>Games, art and too much coffee</Box>
        <Row sx={{ gap: 1, mt: '14px' }}>
          {['Follow', 'Message'].map((title) => (
            <Row
              key={title}
              sx={{
                flex: 1,
                justifyContent: 'center',
                height: 34,
                borderRadius: '9px',
                backgroundColor: exampleColors.raised,
                fontWeight: 600,
              }}
            >
              {title}
            </Row>
          ))}
        </Row>
      </Column>

      <Row sx={{ alignItems: 'stretch', flexGrow: 1, gap: '2px', mt: 2 }}>
        {[0, 1, 2].map((index) => (
          <ExampleCover key={index} index={index} sx={{ flex: 1 }} />
        ))}
      </Row>
    </ExamplePage>
  );
}

const stories: ExamplePerson[] = ['own', 0, 1, 2];

export function SocialFeedPage() {
  return (
    <ExamplePage sx={socialPage}>
      <Row sx={{ flexShrink: 0, gap: '14px', pt: '14px', pl: 1.5 }}>
        {stories.map((person) => (
          <Column
            key={person}
            sx={{ flexShrink: 0, alignItems: 'center', gap: '6px' }}
          >
            <StoryRing gap={4} lineWidth={3}>
              <ExampleAvatar person={person} side={78} />
            </StoryRing>
            <Box sx={{ fontSize: 12 }}>{personName(person).toLowerCase()}</Box>
          </Column>
        ))}
      </Row>

      <Row sx={{ flexShrink: 0, gap: 1, height: 58, mt: '6px', px: '10px' }}>
        <StoryRing gap={2} lineWidth={2}>
          <ExampleAvatar person="own" side={32} />
        </StoryRing>
        <Box sx={{ flexGrow: 1, fontSize: 14, fontWeight: 600 }}>
          {personName('own').toLowerCase()}
        </Box>
        <MoreHorizIcon sx={{ fontSize: 24 }} />
      </Row>

      <ExampleCover index={1} sx={{ flexGrow: 1 }} />

      <Row sx={{ flexShrink: 0, gap: 2, height: 50, px: '14px' }}>
        <FavoriteBorderIcon sx={{ fontSize: 25 }} />
        <ChatBubbleOutlineIcon sx={{ fontSize: 24 }} />
        <SendIcon sx={{ fontSize: 24 }} />
        <BookmarkBorderIcon sx={{ fontSize: 26, ml: 'auto' }} />
      </Row>
    </ExamplePage>
  );
}

type StoryRingProps = {
  gap: number;
  lineWidth: number;
  children: ReactNode;
};

function StoryRing({ gap, lineWidth, children }: Readonly<StoryRingProps>) {
  return (
    <Box
      sx={{
        p: `${lineWidth}px`,
        borderRadius: '50%',
        backgroundImage: 'linear-gradient(to bottom right, #6d7cff, #40c8e0)',
      }}
    >
      <Box sx={{ p: `${gap}px`, borderRadius: '50%', ...socialPage }}>
        {children}
      </Box>
    </Box>
  );
}

export function SocialCommentsPage() {
  return (
    <ExamplePage sx={{ backgroundColor: '#212121' }}>
      <Box
        sx={{
          alignSelf: 'center',
          flexShrink: 0,
          width: 36,
          height: 4,
          mt: 1.5,
          borderRadius: 999,
          backgroundColor: '#737373',
        }}
      />
      <Box
        sx={{ mt: '14px', fontSize: 16, fontWeight: 700, textAlign: 'center' }}
      >
        Comments
      </Box>

      <Column sx={{ gap: 2.5, mt: '22px', px: '14px' }}>
        <SocialComment person={0} time="5h" text="where is this?" />
        <SocialComment
          person="own"
          time="4h"
          text="a new map, come and play"
          isReply
        />
        <SocialComment person="own" time="2h" text="part two is tonight" />
        <SocialComment person={1} time="1h" text="I am in" />
      </Column>

      <Row
        sx={{
          gap: 1.5,
          mt: 'auto',
          p: '14px',
          borderTop: `1px solid ${exampleColors.line}`,
        }}
      >
        <ExampleAvatar person={2} side={42} />
        <Row
          sx={{
            flexGrow: 1,
            height: 42,
            px: '14px',
            boxSizing: 'border-box',
            border: '1px solid #4d4d4d',
            borderRadius: 999,
            fontSize: 14,
            color: exampleColors.secondaryText,
          }}
        >
          Add a comment
        </Row>
      </Row>
    </ExamplePage>
  );
}

type SocialCommentProps = {
  person: ExamplePerson;
  time: string;
  text: string;
  isReply?: boolean;
};

function SocialComment({
  person,
  time,
  text,
  isReply = false,
}: Readonly<SocialCommentProps>) {
  return (
    <Row
      sx={{ alignItems: 'flex-start', gap: '10px', pl: isReply ? '42px' : 0 }}
    >
      <ExampleAvatar person={person} side={isReply ? 24 : 32} />
      <Column sx={{ flexGrow: 1, gap: '3px', fontSize: 14 }}>
        <Row sx={{ gap: '6px', fontSize: 13 }}>
          <Box sx={{ fontWeight: 600 }}>{personName(person).toLowerCase()}</Box>
          <Box sx={{ color: exampleColors.secondaryText }}>{time}</Box>
        </Row>
        <Box>{text}</Box>
        <Box
          sx={{
            mt: '2px',
            fontSize: 12,
            fontWeight: 600,
            color: exampleColors.secondaryText,
          }}
        >
          Reply
        </Box>
      </Column>
      <FavoriteBorderIcon
        sx={{ fontSize: 18, mt: '10px', color: exampleColors.secondaryText }}
      />
    </Row>
  );
}
