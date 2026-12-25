# Architecture

## Purpose

A personal RSS reader that replaces Inoreader.

- A feed is unsubscribed only by an explicit user action. It keeps being fetched no matter how long shiome goes unused.
- A failing feed is retried at growing intervals and shown as failing. It is never removed.
- An article becomes read when its preview is opened or by an explicit action. Time alone never marks it as read, and it is never deleted automatically.
- shiome is for finding and choosing articles. It shows a preview, and the full article opens on the original site in a new tab.

Used on desktop (keyboard) and phone (touch).

## Objects and screens

| Object  | Attributes                                              | Collection | Single          |
| ------- | ------------------------------------------------------- | ---------- | --------------- |
| Article | title, URL, excerpt, published time, read state, feed   | `/`        | `/articles/:id` |
| Feed    | title, feed URL, site URL, folders, last fetch, failure | `/feeds`   | `/feeds/:id`    |

- `/` lists articles from all feeds, newest first. Feed, folder, unread, and search are filters held in the URL, so there is one article list.
- The unfiltered list marks where the previous visit ended. Articles above the line arrived since then.
- On desktop the article preview opens beside or inside the list. On phone it is its own view.
- A folder is a label on a feed, not a screen. A feed can have several.
- Each file in `src/routes/` is a screen, and its name is the URL.
- The main navigation has two entries: Articles and Feeds.

| Object          | Actions                                         |
| --------------- | ----------------------------------------------- |
| Article         | open the original, mark as read, mark as unread |
| Articles (list) | mark the listed articles as read                |
| Feed            | rename, set folders, fetch now, unsubscribe     |
| Feeds (list)    | subscribe by URL, import OPML, export OPML      |

## Architecture

One Cloudflare Worker serves the Solid SPA, the Hono API, and the scheduled fetch.

```text
Cron Trigger -> Worker: select due feeds -> Queue -> Worker: fetch, parse, store -> D1
Browser -> Cloudflare Access -> Worker: SPA and /api/* -> D1
```

- Cloudflare Access protects the whole Worker. It is enabled before the first deployment that can fetch a URL given by a request.
- Request and form input share Valibot schemas.

### Fetching

- `feeds.next_fetch_at` decides which feeds are due. Each queue message covers one feed.
- The base interval is 2 hours. About 200 feeds then use about 7,200 of the 10,000 queue operations Workers Free allows per day. Hourly fetching would need about 14,400.
- Requests send `If-None-Match` and `If-Modified-Since` when the feed provided them.
- A failure increases the interval up to a fixed maximum. A success resets it.
- Articles are identified by feed and entry ID, falling back to the entry URL.
- Only a plain-text excerpt is stored, not the full content. This keeps D1 small and avoids rendering third-party HTML.

### Order and previous visit

- The list is ordered by `arrived_at`: the publication time for articles found by a feed's first fetch, and the fetch time after that. An article that a feed publishes late therefore still appears above the line.
- The end of the previous visit is stored on the server, so desktop and phone share it.

### Reading data in the browser

Server data is a computation, not a state that components fill in. No component keeps its own `loading` or `error` flag for a read.

- The URL holds the filters and the open article, so the URL decides what is fetched.
- A changed filter keeps the current list on screen until the new one is ready, and then the list, its heading, and the current filter change together. `isPending` marks the wait.
- Opening another article shows its loading state at once (`<Loading on={...}>`), because the previous article is not a useful stand-in.
- Data the list should not wait for, such as unread counts, uses `createDeferred`.
- `<Loading>` and `<Errored>` surround each region (list, preview, counts), so one failing region leaves the others usable.
- A read takes its inputs before the first `await`, and aborts its request in `onCleanup` when a newer one replaces it.

### Changing data in the browser

A change whose result is known in advance is shown at once and sent in the background. Each one is an `action` that writes to a `createOptimisticStore`, sends the request, and refreshes the affected data. If the request fails, the write is undone without rollback code.

| Action                                    | Shown before the server answers |
| ----------------------------------------- | ------------------------------- |
| mark as read or unread, one or all listed | the new read state              |
| rename a feed, set its folders            | the new name or folders         |
| unsubscribe                               | the feed leaves the list        |
| subscribe by URL, fetch now               | only that it is in progress     |

- With the unread filter on, an article marked as read stays in its place and takes the read style. It leaves the list when the page reloads or the filter changes, so rows never move while the user is choosing.
- The result of the last row depends on another site, so it is never guessed.
- An `action` uses `yield`, not `await`. A write after `await` falls outside the update.
- A failed change is reported where the user made it, with a way to retry. `<Errored>` does not catch it, so the action or its caller does.
- Leaving a screen does not cancel a change already sent.

The OPML import is outside this model. It is a run that the user starts, with progress per feed, and it keeps its own state.

### Search

Search covers titles and excerpts. It uses SQLite FTS5 with the trigram tokenizer, which matches Japanese without word segmentation but only from 3 characters. Shorter terms, including the many two-character Japanese words, use `LIKE`.

### OPML import

1. The user picks a file, and the browser parses it.
2. The browser sends one feed per request, four requests at a time, and the result of each is shown in the list.

A feed listed under several folders is imported once with all of them.

One feed per request stays within the 50 external requests that Workers Free allows per invocation.

### Data

| Table          | Columns                                                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `feeds`        | id, url (unique), site_url, title, language, etag, last_modified, next_fetch_at, last_succeeded_at, failure_count, last_error |
| `folders`      | id, name (unique)                                                                                                             |
| `feed_folders` | feed_id, folder_id                                                                                                            |
| `articles`     | id, feed_id, entry_id (unique per feed), url, title, excerpt, published_at, arrived_at, read_at                               |
| `articles_fts` | title, excerpt                                                                                                                |
| `visits`       | ended_at                                                                                                                      |

## Design system

See [DESIGN.md](../DESIGN.md).

## Order of work

1. Build the design system and its catalog
2. Build the OPML import screen, deploy it behind Access, and measure fetch failures and CPU time
3. Decide between Workers Free and Paid from the measurements
4. Add D1, scheduled fetching, and the article list
5. Run alongside Inoreader until its renewal date, then cancel it

## Open questions

- When does a visit end? A fixed idle time, such as 30 minutes, is the simplest rule.
- Does D1 support the trigram tokenizer? It is confirmed on SQLite itself, not on D1.
