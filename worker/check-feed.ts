import { parseFeed } from 'feedsmith';
import type { FeedCheckResultData } from '../shared/feed-check.ts';

const timeoutMs = 15_000;
const maxBytes = 5 * 1024 * 1024;

const readUpTo = async (response: Response, maxBytes: number): Promise<Uint8Array | null> => {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of response.body ?? []) {
    size += chunk.byteLength;
    if (size > maxBytes) {
      return null;
    }
    chunks.push(chunk);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
};

const decode = (bytes: Uint8Array, contentType: string | null): string => {
  const xmlDeclaration = new TextDecoder('latin1').decode(bytes.subarray(0, 200));
  const charset =
    contentType?.match(/charset="?([\w-]+)/i)?.[1] ??
    xmlDeclaration.match(/<\?xml[^>]*encoding=["']([\w-]+)/i)?.[1] ??
    'utf-8';
  try {
    return new TextDecoder(charset).decode(bytes);
  } catch {
    return new TextDecoder().decode(bytes);
  }
};

const parse = (text: string): FeedCheckResultData => {
  try {
    const { format, feed } = parseFeed(text);
    const title = format === 'atom' ? feed.title?.value : feed.title;
    const articles = format === 'atom' ? feed.entries : feed.items;
    return { status: 'ok', title: title ?? null, articleCount: articles?.length ?? 0 };
  } catch {
    return { status: 'notFeed' };
  }
};

export const checkFeed = async (url: string): Promise<FeedCheckResultData> => {
  try {
    const response = await fetch(url, {
      headers: {
        Accept:
          'application/atom+xml, application/rss+xml, application/feed+json, application/xml;q=0.9, */*;q=0.8',
        'User-Agent': 'shiome',
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) {
      await response.body?.cancel();
      return { status: 'httpError', httpStatus: response.status };
    }
    const bytes = await readUpTo(response, maxBytes);
    if (!bytes) {
      return { status: 'tooLarge' };
    }
    return parse(decode(bytes, response.headers.get('Content-Type')));
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'TimeoutError';
    return { status: timedOut ? 'timedOut' : 'unreachable' };
  }
};
