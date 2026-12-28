import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import SearchIcon from '@mui/icons-material/Search';
import SettingsIcon from '@mui/icons-material/SettingsOutlined';

import type { ExamplePerson } from '../exampleAvatars';
import { exampleColors } from './colors';
import {
  Column,
  ExampleAvatar,
  ExampleBar,
  ExampleCover,
  ExamplePage,
  PersonRow,
  Row,
} from './parts';

const counts = [
  { name: 'Friends', count: 45 },
  { name: 'Following', count: 16 },
  { name: 'Followers', count: 32 },
];

const xboxButton = {
  justifyContent: 'center',
  height: 32,
  boxSizing: 'border-box',
  border: '1px solid #6b6b6b',
  borderRadius: '8px',
  backgroundColor: '#424242',
  fontSize: 14,
  fontWeight: 600,
};

export function XboxProfilePage() {
  return (
    <ExamplePage
      sx={{
        boxSizing: 'border-box',
        p: 2,
        backgroundImage: `linear-gradient(to bottom left, #4d4d4d, ${exampleColors.background} 60%)`,
      }}
    >
      <Row sx={{ justifyContent: 'space-between' }}>
        <XboxIconButton>
          <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
        </XboxIconButton>
        <XboxIconButton>
          <SettingsIcon sx={{ fontSize: 20 }} />
        </XboxIconButton>
      </Row>

      <PersonRow
        person="own"
        side={64}
        dot={{ side: 16, ring: 2, background: exampleColors.background }}
        detail="Online"
        sx={{ gap: 3, mt: 3 }}
        nameSx={{ fontSize: 20, fontWeight: 600 }}
        detailSx={{ fontSize: 14 }}
      />

      <Row sx={{ mt: 2.5 }}>
        {counts.map(({ name, count }) => (
          <Column key={name} sx={{ flex: 1, gap: '3px', pl: 2 }}>
            <Box sx={{ fontSize: 16, fontWeight: 700 }}>{count}</Box>
            <Box sx={{ fontSize: 14, color: exampleColors.secondaryText }}>
              {name}
            </Box>
          </Column>
        ))}
      </Row>

      <Row sx={{ gap: 1, mt: 2.5 }}>
        <Row sx={{ ...xboxButton, flexGrow: 1 }}>Appear offline</Row>
        <Row sx={{ ...xboxButton, width: 32 }}>
          <MoreHorizIcon sx={{ fontSize: 20 }} />
        </Row>
      </Row>

      <XboxTabs
        titles={['Activity', 'Posts', 'Achievements', 'About']}
        fontSize={14}
      />

      <Column sx={{ gap: '10px', mt: '14px' }}>
        {[0.8, 0.4].map((progress, index) => (
          <Row key={progress} sx={{ gap: 1.5 }}>
            <ExampleCover
              index={index}
              sx={{ width: 44, height: 44, borderRadius: '6px' }}
            />
            <Column sx={{ gap: '10px' }}>
              <Box
                sx={{
                  width: 130,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: '#666666',
                }}
              />
              <ExampleBar
                progress={progress}
                track="#474747"
                fill="#cccccc"
                sx={{ width: 260, height: 5 }}
              />
            </Column>
          </Row>
        ))}
      </Column>
    </ExamplePage>
  );
}

export function XboxFriendsPage() {
  return (
    <ExamplePage sx={{ boxSizing: 'border-box', p: 2 }}>
      <Row sx={{ gap: '10px' }}>
        <ExampleAvatar person={0} side={40} />
        <Box sx={{ flexGrow: 1, fontSize: 26, fontWeight: 600 }}>Social</Box>
        <XboxIconButton>
          <SearchIcon sx={{ fontSize: 20 }} />
        </XboxIconButton>
        <XboxIconButton>
          <AddIcon sx={{ fontSize: 20 }} />
        </XboxIconButton>
      </Row>
      <XboxTabs titles={['Friends', 'Parties', 'Chats']} fontSize={15} />
      <Box sx={{ mt: 2.5, mb: 0.5, fontSize: 20 }}>Online</Box>
      <XboxFriend person={1} activity="Playing a game" />
      <XboxFriend person="own" activity="Online" />
      <XboxFriend person={2} activity="Online" />
      <XboxFriend person={3} activity="Playing a game" />
    </ExamplePage>
  );
}

type XboxFriendProps = {
  person: ExamplePerson;
  activity: string;
};

function XboxFriend({ person, activity }: Readonly<XboxFriendProps>) {
  return (
    <PersonRow
      person={person}
      side={40}
      dot={{ side: 10, ring: 2, background: exampleColors.background }}
      detail={activity}
      sx={{ gap: 1, height: 64, pl: 1 }}
      nameSx={{ fontSize: 15, fontWeight: 700 }}
      detailSx={{ fontSize: 14 }}
    />
  );
}

type XboxTabsProps = {
  titles: string[];
  fontSize: number;
};

function XboxTabs({ titles, fontSize }: Readonly<XboxTabsProps>) {
  return (
    <Row sx={{ mt: 2.5 }}>
      {titles.map((title, index) => (
        <Box
          key={title}
          sx={{
            flex: '1 0 auto',
            pb: 1,
            borderBottom: '3px solid',
            borderColor: index === 0 ? '#ffffff' : 'transparent',
            fontSize,
            fontWeight: 600,
            textAlign: 'center',
            color: index === 0 ? '#ffffff' : exampleColors.secondaryText,
          }}
        >
          {title}
        </Box>
      ))}
    </Row>
  );
}

function XboxIconButton({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <Row
      sx={{
        justifyContent: 'center',
        width: 32,
        height: 32,
        borderRadius: '8px',
        backgroundColor: '#333333',
      }}
    >
      {children}
    </Row>
  );
}
