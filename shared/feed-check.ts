import * as v from 'valibot';

export const FeedCheckRequestSchema = v.object({
  url: v.pipe(v.string(), v.trim(), v.url(), v.regex(/^https?:/i)),
});

export const FeedCheckResultSchema = v.variant('status', [
  v.object({
    status: v.literal('ok'),
    title: v.nullable(v.pipe(v.string(), v.trim())),
    articleCount: v.number(),
  }),
  v.object({ status: v.literal('httpError'), httpStatus: v.number() }),
  v.object({ status: v.picklist(['unreachable', 'timedOut', 'tooLarge', 'notFeed']) }),
]);

export type FeedCheckResultData = v.InferOutput<typeof FeedCheckResultSchema>;
