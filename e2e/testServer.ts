import { setTimeout as wait } from 'node:timers/promises';
import type { BrowserContext, Route } from '@playwright/test';

import { answerAdScript, type AdService } from './testAds.ts';

const STORAGE_URL =
  'https://firebasestorage.googleapis.com/v0/b/test-bucket/o/';

const PICTURE = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  'base64',
);

const file = (name: string) =>
  Buffer.concat([PICTURE, Buffer.from(`content of ${name}`)]);

const storageUrl = (name: string) => `${STORAGE_URL}${name}?alt=media`;

export const FILES = {
  readyMadeAvatar: file('ready-made avatar'),
  ownAvatar: file('own avatar'),
  mainPiece: file('main piece'),
  sidePiece: file('side piece'),
  featuredPiece: file('featured piece'),
};

const storageFiles: Record<string, { body: Buffer; contentType: string }> = {
  'avatar1.jpeg': { body: FILES.readyMadeAvatar, contentType: 'image/jpeg' },
  'image-1.png': { body: FILES.ownAvatar, contentType: 'image/png' },
  'poster.jpg': { body: PICTURE, contentType: 'image/jpeg' },
  'main.gif': { body: FILES.mainPiece, contentType: 'image/gif' },
  'side.gif': { body: FILES.sidePiece, contentType: 'image/gif' },
  'featured.gif': { body: FILES.featuredPiece, contentType: 'image/gif' },
};

export const READY_MADE_AVATAR = 'Old circus clown with a ruffled collar';

export const USER = { email: 'player@example.com', password: 'secret1' };

const readyMadeAvatar = {
  name: 'avatar1',
  imageUrl: storageUrl('avatar1.jpeg'),
};

const ownAvatar = {
  id: 'own-avatar',
  url: storageUrl('image-1.png'),
  name: 'image-1.png',
  prompt: 'A robot DJ',
  style: 'neon',
  extension: 'png',
  createdAt: '2026-12-28',
};

const album = {
  id: 'album-1',
  userId: 'user-1',
  name: 'Games',
  avatarCount: 1,
};

const media = {
  previewUrl: storageUrl('preview.mp4'),
  posterUrl: storageUrl('poster.jpg'),
  pieces: [
    { id: 'main', url: storageUrl('main.gif'), width: 506, height: 800 },
    { id: 'side', url: storageUrl('side.gif'), width: 100, height: 800 },
    {
      id: 'featured',
      url: storageUrl('featured.gif'),
      width: 630,
      height: 945,
    },
  ].map((piece) => ({ ...piece, bytes: 1_000_000 })),
};

const ownArtwork = {
  id: 'own-artwork',
  status: 'ready',
  failure: null,
  prompt: 'A dragon asleep on gold',
  style: 'neon',
  avatarId: null,
  media,
};

const API_ANSWERS: Record<string, unknown> = {
  'GET /avatars': [readyMadeAvatar],
  'GET /avatars/library': [ownAvatar],
  'GET /albums': [album],
  'GET /albums/album-1': {
    albumMetadata: album,
    avatars: [{ ...ownAvatar, avatarId: ownAvatar.id }],
  },
  'GET /artworks/library': [ownArtwork],
  'GET /artworks/settings': {
    isCreateAvailable: true,
    price: 6,
    promptMaxLength: 300,
  },
  'GET /users/profile': { ...USER, credits: 6, displayName: 'Player' },
  'POST /auth': {},
  'POST /avatars': {
    generatedAvatarUrls: [ownAvatar.url],
    remainingCredits: 4,
  },
  'POST /artworks': {
    artwork: {
      ...ownArtwork,
      id: 'new-artwork',
      status: 'queued',
      media: null,
    },
    remainingCredits: 0,
  },
};

const API_DOWNLOADS: Record<string, Buffer> = {
  '/avatars/avatar1.jpeg/download': FILES.readyMadeAvatar,
  '/avatars/library/image-1.png/download': FILES.ownAvatar,
  '/albums/album-1/avatars/own-avatar/download': FILES.ownAvatar,
};

const PUBLIC_API = ['GET /avatars', 'GET /artworks/settings'];

const firestoreValue = (value: unknown): object => {
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(firestoreValue) } };
  }
  if (typeof value === 'object' && value !== null) {
    return { mapValue: { fields: firestoreFields(value) } };
  }
  return typeof value === 'number'
    ? { integerValue: String(value) }
    : { stringValue: value };
};

const firestoreFields = (data: object) =>
  Object.fromEntries(
    Object.entries(data).map(([key, value]) => [key, firestoreValue(value)]),
  );

const TIME = '2026-12-28T00:00:00Z';

const DOCUMENTS: Record<string, Record<string, object>> = {
  avatars: { avatar1: readyMadeAvatar },
  artworks: {
    'horned-knight': { name: 'Horned Knight', position: 1, ...media },
  },
};

export const answerQuery = (body: string) => {
  const [{ collectionId }] = JSON.parse(body).structuredQuery.from;
  return Object.entries(DOCUMENTS[collectionId]).map(([id, data]) => ({
    readTime: TIME,
    document: {
      createTime: TIME,
      updateTime: TIME,
      name: `projects/test-project/databases/(default)/documents/${collectionId}/${id}`,
      fields: firestoreFields(data),
    },
  }));
};

const base64Url = (data: object) =>
  Buffer.from(JSON.stringify(data)).toString('base64url');

const makeToken = () => {
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    sub: 'user-1',
    user_id: 'user-1',
    iat: now,
    exp: now + 3600,
  };
  return `${base64Url({ alg: 'none' })}.${base64Url(claims)}.signature`;
};

export class TestServer {
  allowsStorageRequests = true;
  failsDownloads = false;
  refusesDescriptions = false;
  slowFile = '';
  ads: AdService = 'blocked';
  private readonly token = makeToken();

  async start(context: BrowserContext) {
    await context.route(/^https:/, (route) => route.abort());
    await context.route('**/tag/js/gpt.js', (route) =>
      answerAdScript(route, this.ads),
    );
    await context.route('**/api/v1/**', (route) => this.answerApi(route));
    await context.route(`${STORAGE_URL}**`, (route) =>
      this.answerStorage(route),
    );
    await context.route('**/documents:runQuery', (route) =>
      this.answerJson(route, answerQuery(route.request().postData() ?? '')),
    );
    await context.route(/accounts:(signInWithPassword|signUp)/, (route) =>
      this.answerJson(route, {
        idToken: this.token,
        refreshToken: 'refresh',
        expiresIn: '3600',
        localId: 'user-1',
        email: USER.email,
      }),
    );
    await context.route('**/accounts:lookup**', (route) =>
      this.answerJson(route, {
        users: [{ localId: 'user-1', email: USER.email }],
      }),
    );
  }

  private answerJson(route: Route, json: unknown, status = 200) {
    return route.fulfill({
      status,
      json,
      headers: { 'access-control-allow-origin': '*' },
    });
  }

  private answerApi(route: Route) {
    const request = route.request();
    const path = new URL(request.url()).pathname.replace('/api/v1', '');
    const call = `${request.method()} ${path}`;
    const isSignedIn =
      request.headers().authorization === `Bearer ${this.token}`;

    if (!isSignedIn && !PUBLIC_API.includes(call)) {
      return this.answerJson(route, { message: 'Unauthorized' }, 401);
    }
    if (path in API_DOWNLOADS) {
      return this.failsDownloads
        ? this.answerJson(route, { message: 'Server error' }, 500)
        : route.fulfill({
            body: API_DOWNLOADS[path],
            contentType: 'application/octet-stream',
          });
    }
    if (call === 'POST /avatars' && this.refusesDescriptions) {
      return this.answerJson(route, { status: 'ContentPolicyError' }, 400);
    }
    return call in API_ANSWERS
      ? this.answerJson(route, { success: true, data: API_ANSWERS[call] })
      : this.answerJson(route, { message: 'Not found' }, 404);
  }

  private async answerStorage(route: Route) {
    const request = route.request();
    const name = new URL(request.url()).pathname.split('/').at(-1) ?? '';
    const isPageRequest = request.resourceType() === 'fetch';

    if (!(name in storageFiles)) return route.abort();
    if (isPageRequest && !this.allowsStorageRequests) return route.abort();
    if (name === this.slowFile) await wait(500);

    return route.fulfill({
      ...storageFiles[name],
      headers: { 'access-control-allow-origin': '*' },
    });
  }
}
