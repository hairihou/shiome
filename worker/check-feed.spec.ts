import { exports } from 'cloudflare:workers';
import { afterEach, describe, expect, type MockInstance, test, vi } from 'vite-plus/test';

const feedUrl = 'https://feed.example/rss';
const rss = (title: string): string =>
  `<rss version="2.0"><channel><title>${title}</title><item><title>a</title></item><item><title>b</title></item></channel></rss>`;

const check = (body: unknown): Promise<Response> => {
  return exports.default.fetch('https://example.com/api/feed-checks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
};

const siteResponds = (respond: () => Promise<Response>): MockInstance<typeof fetch> => {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(respond);
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('POST /api/feed-checks', () => {
  test('returns the title and the number of articles of a feed', async () => {
    siteResponds(async () => new Response(rss('Tide')));

    expect(await (await check({ url: feedUrl })).json()).toEqual({
      status: 'ok',
      title: 'Tide',
      articleCount: 2,
    });
  });

  test('returns the title and the number of articles of an Atom feed', async () => {
    const atom =
      '<feed xmlns="http://www.w3.org/2005/Atom"><title type="text">Tide</title><entry><title>a</title></entry></feed>';
    siteResponds(async () => new Response(atom));

    expect(await (await check({ url: feedUrl })).json()).toEqual({
      status: 'ok',
      title: 'Tide',
      articleCount: 1,
    });
  });

  test('ignores whitespace around the URL', async () => {
    const fetch = siteResponds(async () => new Response(rss('Tide')));

    await check({ url: ` ${feedUrl}\n` });

    expect(fetch).toHaveBeenCalledWith(feedUrl, expect.anything());
  });

  test('decodes a feed by the encoding in its XML declaration', async () => {
    const shiftJisSea = [0x8a, 0x43];
    const [before, after] = `<?xml version="1.0" encoding="Shift_JIS"?>${rss('|')}`.split('|');
    const encoder = new TextEncoder();
    const bytes = new Uint8Array([
      ...encoder.encode(before),
      ...shiftJisSea,
      ...encoder.encode(after),
    ]);
    siteResponds(async () => new Response(bytes));

    expect(await (await check({ url: feedUrl })).json()).toMatchObject({ title: '\u6d77' });
  });

  test.each([
    [
      'an HTTP error',
      async (): Promise<Response> => new Response('', { status: 404 }),
      { status: 'httpError', httpStatus: 404 },
    ],
    [
      'a page that is not a feed',
      async (): Promise<Response> => new Response('<html></html>'),
      { status: 'notFeed' },
    ],
    [
      'a body over 5 MiB',
      async (): Promise<Response> => new Response(new Uint8Array(5 * 1024 * 1024 + 1)),
      { status: 'tooLarge' },
    ],
    [
      'a failed connection',
      async (): Promise<Response> => Promise.reject(new TypeError('failed')),
      { status: 'unreachable' },
    ],
    [
      'a timeout',
      async (): Promise<Response> => Promise.reject(new DOMException('', 'TimeoutError')),
      { status: 'timedOut' },
    ],
  ])('reports %s', async (_, respond, expected) => {
    siteResponds(respond);

    expect(await (await check({ url: feedUrl })).json()).toEqual(expected);
  });

  test.each([[{}], [{ url: 'not a url' }], [{ url: 'file:///etc/passwd' }]])(
    'rejects %j without fetching',
    async (body) => {
      const fetch = siteResponds(async () => new Response(rss('Tide')));

      expect((await check(body)).status).toBe(400);
      expect(fetch).not.toHaveBeenCalled();
    },
  );
});
