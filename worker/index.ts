import { Hono } from 'hono';
import * as v from 'valibot';
import { FeedCheckRequest } from '../shared/feed-check.ts';
import { checkFeed } from './check-feed.ts';

const app = new Hono<{ Bindings: Env }>().basePath('/api');

app.get('/health', (c) => c.json({ status: 'ok' }));

app.post('/feed-checks', async (c) => {
  const request = v.safeParse(FeedCheckRequest, await c.req.json().catch(() => undefined));
  if (!request.success) return c.json({ error: 'invalid request' }, 400);
  return c.json(await checkFeed(request.output.url));
});

export default app;
