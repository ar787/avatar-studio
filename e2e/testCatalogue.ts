import { answerQuery } from './testServer.ts';

globalThis.fetch = async (input, init) => {
  const { url } = new Request(input);
  if (!url.endsWith('/documents:runQuery')) {
    throw new Error(`The test build must not open ${url}`);
  }
  return Response.json(answerQuery(String(init?.body)));
};
