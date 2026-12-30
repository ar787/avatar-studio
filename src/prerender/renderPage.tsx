import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import createEmotionServer from '@emotion/server/create-instance';
import type { QueryKey } from '@tanstack/react-query';
import { createMemoryHistory } from '@tanstack/react-router';
import { attachRouterServerSsrUtils } from '@tanstack/react-router/ssr/server';
import { renderToString } from 'react-dom/server';

import AppRoot from '@/AppRoot';
import { artworksQuery } from '@/hooks/queries/artworks';
import { avatarsQuery } from '@/hooks/queries/avatars';
import { createQueryClient } from '@/queryClient';
import { createAppRouter } from '@/router';
import type { Catalogue } from './catalogue';

export type Page = {
  path: string;
  listKey?: QueryKey;
};

const ROOT = '<div id="root">';

export const renderPage = async (
  { path, listKey }: Page,
  { avatars, artworks }: Catalogue,
  template: string,
) => {
  const queryClient = createQueryClient();
  queryClient.setQueryData(avatarsQuery.queryKey, avatars);
  queryClient.setQueryData(artworksQuery.queryKey, artworks);

  const router = createAppRouter(queryClient);
  router.update({
    ...router.options,
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  attachRouterServerSsrUtils({ router, manifest: undefined });

  await router.load();
  if (router.state.statusCode !== 200) {
    throw new Error(`${path} answers ${router.state.statusCode}`);
  }

  queryClient.removeQueries({
    predicate: ({ queryKey }) => queryKey[0] !== listKey?.[0],
  });
  await router.serverSsr!.dehydrate();

  const cache = createCache({ key: 'css' });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } =
    createEmotionServer(cache);

  const html = renderToString(
    <CacheProvider value={cache}>
      <div id="root">
        <AppRoot queryClient={queryClient} router={router} />
      </div>
    </CacheProvider>,
  );
  const styles = constructStyleTagsFromChunks(extractCriticalToChunks(html));
  const { attrs, children } = router.serverSsr!.takeBufferedScripts()!;
  router.serverSsr!.cleanup();

  const bodyStart = html.indexOf(ROOT);
  return template
    .replace(/\s*<title>.*<\/title>/, '')
    .replace('</head>', () => `${html.slice(0, bodyStart)}${styles}</head>`)
    .replace(`${ROOT}</div>`, () => html.slice(bodyStart))
    .replace(
      '<script ',
      () =>
        `<script class="${attrs?.className}" id="${attrs?.id}">${children}</script><script `,
    );
};
