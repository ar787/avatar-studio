import type { ComponentType } from 'react';

import type { AvatarPlatform, PreviewSurface } from '@/types/avatarPreview';
import {
  DiscordChatPage,
  DiscordMembersPage,
  DiscordProfilePage,
} from './pages/DiscordPages';
import {
  PlayStationChatPage,
  PlayStationFriendsPage,
  PlayStationProfilePage,
} from './pages/PlayStationPages';
import {
  SocialCommentsPage,
  SocialFeedPage,
  SocialProfilePage,
} from './pages/SocialPages';
import { SteamChatPage, SteamFriendsPage } from './pages/SteamPages';
import { SteamProfilePage } from './pages/SteamProfilePage';
import { TwitchChannelPage, TwitchFollowingPage } from './pages/TwitchPages';
import { XboxFriendsPage, XboxProfilePage } from './pages/XboxPages';

type PreviewDevice = {
  width: number;
  height: number;
  maxWidth: number;
  note: string;
};

export type PreviewPage = {
  surface: PreviewSurface;
  label: string;
  device: PreviewDevice;
  Page: ComponentType;
};

type Platform = {
  value: AvatarPlatform;
  label: string;
  borderRadius: string;
  smallSizes: number[];
  pages: PreviewPage[];
};

const phone: PreviewDevice = {
  width: 390,
  height: 440,
  maxWidth: 390,
  note: 'Example page, about the same size as on a phone.',
};

const computer: PreviewDevice = {
  width: 976,
  height: 1100,
  maxWidth: 560,
  note: 'Example page, smaller than on a computer.',
};

const television: PreviewDevice = {
  width: 960,
  height: 1080,
  maxWidth: 560,
  note: 'Example of the left half of a TV screen, smaller than on a TV.',
};

export const PLATFORMS: Platform[] = [
  {
    value: 'discord',
    label: 'Discord',
    borderRadius: '50%',
    smallSizes: [128, 80, 40, 32, 16],
    pages: [
      {
        surface: 'profile',
        label: 'Profile',
        device: phone,
        Page: DiscordProfilePage,
      },
      { surface: 'chat', label: 'Chat', device: phone, Page: DiscordChatPage },
      {
        surface: 'members',
        label: 'Members',
        device: phone,
        Page: DiscordMembersPage,
      },
    ],
  },
  {
    value: 'steam',
    label: 'Steam',
    borderRadius: '3%',
    smallSizes: [184, 64, 32],
    pages: [
      {
        surface: 'profile',
        label: 'Profile',
        device: computer,
        Page: SteamProfilePage,
      },
      { surface: 'chat', label: 'Chat', device: phone, Page: SteamChatPage },
      {
        surface: 'friends',
        label: 'Friends',
        device: phone,
        Page: SteamFriendsPage,
      },
    ],
  },
  {
    value: 'xbox',
    label: 'Xbox',
    borderRadius: '50%',
    smallSizes: [128, 64, 40, 24],
    pages: [
      {
        surface: 'profile',
        label: 'Profile',
        device: phone,
        Page: XboxProfilePage,
      },
      {
        surface: 'friends',
        label: 'Friends',
        device: phone,
        Page: XboxFriendsPage,
      },
    ],
  },
  {
    value: 'playStation',
    label: 'PlayStation',
    borderRadius: '50%',
    smallSizes: [128, 64, 40, 28],
    pages: [
      {
        surface: 'profile',
        label: 'Profile',
        device: television,
        Page: PlayStationProfilePage,
      },
      {
        surface: 'chat',
        label: 'Chat',
        device: phone,
        Page: PlayStationChatPage,
      },
      {
        surface: 'friends',
        label: 'Friends',
        device: phone,
        Page: PlayStationFriendsPage,
      },
    ],
  },
  {
    value: 'twitch',
    label: 'Twitch',
    borderRadius: '50%',
    smallSizes: [64, 50, 30],
    pages: [
      {
        surface: 'channel',
        label: 'Channel',
        device: phone,
        Page: TwitchChannelPage,
      },
      {
        surface: 'following',
        label: 'Following',
        device: phone,
        Page: TwitchFollowingPage,
      },
    ],
  },
  {
    value: 'social',
    label: 'Social',
    borderRadius: '50%',
    smallSizes: [96, 64, 40, 32],
    pages: [
      {
        surface: 'profile',
        label: 'Profile',
        device: phone,
        Page: SocialProfilePage,
      },
      { surface: 'feed', label: 'Feed', device: phone, Page: SocialFeedPage },
      {
        surface: 'comments',
        label: 'Comments',
        device: phone,
        Page: SocialCommentsPage,
      },
    ],
  },
  {
    value: 'original',
    label: 'Original',
    borderRadius: '12%',
    smallSizes: [128, 64, 40, 32, 16],
    pages: [],
  },
];
