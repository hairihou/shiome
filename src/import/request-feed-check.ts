import * as v from 'valibot';
import {
  type FeedCheckResultData,
  FeedCheckRequestSchema,
  FeedCheckResultSchema,
} from '../../shared/feed-check.ts';

export type FeedCheckOutcome = FeedCheckResultData | { status: 'invalidUrl' | 'checkFailed' };

export const requestFeedCheck = async (
  url: string,
  signal: AbortSignal,
): Promise<FeedCheckOutcome> => {
  if (!v.is(FeedCheckRequestSchema, { url })) {
    return { status: 'invalidUrl' };
  }
  try {
    const response = await fetch('/api/feed-checks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
      signal,
    });
    return v.parse(FeedCheckResultSchema, await response.json());
  } catch {
    return { status: 'checkFailed' };
  }
};
