---
version: alpha
name: shiome
description: The sea seen from above, in one hue, where a tide line separates two tones.
omitted:
  - section: motion
    reason: Nothing in the interface moves.
colors:
  light:
    background: 'oklch(1 0 0)'
    text: 'oklch(0.3 0.02 220)'
    text-muted: 'oklch(0.45 0.02 220)'
    primary: 'oklch(0.4 0.055 220)'
    on-primary: 'oklch(1 0 0)'
    selected: 'oklch(0.9 0.03 220)'
    seen-background: 'oklch(0.94 0.013 220)'
    control-border: 'oklch(0.59 0.025 220)'
    error: 'oklch(0.47 0.16 25)'
    logo-accent: 'oklch(0.66 0.05 220)'
  dark:
    background: 'oklch(0.21 0.018 220)'
    text: 'oklch(0.97 0.01 220)'
    text-muted: 'oklch(0.78 0.02 220)'
    primary: 'oklch(0.87 0.022 220)'
    on-primary: 'oklch(0.21 0.018 220)'
    selected: 'oklch(0.35 0.045 220)'
    seen-background: 'oklch(0.29 0.03 220)'
    control-border: 'oklch(0.62 0.03 220)'
    error: 'oklch(0.79 0.09 25)'
    logo-accent: 'oklch(0.63 0.05 220)'
typography:
  title:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1.5
  title-ja:
    fontFamily: "'Hiragino Sans', 'Noto Sans JP', sans-serif"
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1.5
  heading:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.5
  heading-ja:
    fontFamily: "'Hiragino Sans', 'Noto Sans JP', sans-serif"
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.5
  item:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.5
  item-ja:
    fontFamily: "'Hiragino Sans', 'Noto Sans JP', sans-serif"
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.5
  item-unread:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: 1.125rem
    fontWeight: 700
    lineHeight: 1.5
  item-unread-ja:
    fontFamily: "'Hiragino Sans', 'Noto Sans JP', sans-serif"
    fontSize: 1.125rem
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  body-ja:
    fontFamily: "'Hiragino Sans', 'Noto Sans JP', sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.8
  control:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  control-ja:
    fontFamily: "'Hiragino Sans', 'Noto Sans JP', sans-serif"
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  note:
    fontFamily: "'Segoe UI', system-ui, sans-serif"
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.5
  note-ja:
    fontFamily: "'Hiragino Sans', 'Noto Sans JP', sans-serif"
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.5
spacing:
  '1': 0.25rem
  '2': 0.5rem
  '3': 0.75rem
  '4': 1rem
  '6': 1.5rem
  '10': 2.5rem
rounded:
  field: 0.5rem
  control: 999px
components:
  button:
    backgroundColor: '{colors.light.background}'
    textColor: '{colors.light.text}'
    typography: '{typography.control}'
    rounded: '{rounded.control}'
    height: 2.75rem
  button-dark:
    backgroundColor: '{colors.dark.background}'
    textColor: '{colors.dark.text}'
  button-primary:
    backgroundColor: '{colors.light.primary}'
    textColor: '{colors.light.on-primary}'
  button-primary-dark:
    backgroundColor: '{colors.dark.primary}'
    textColor: '{colors.dark.on-primary}'
  link-current:
    backgroundColor: '{colors.light.selected}'
    textColor: '{colors.light.primary}'
    typography: '{typography.control}'
    rounded: '{rounded.control}'
  link-current-dark:
    backgroundColor: '{colors.dark.selected}'
    textColor: '{colors.dark.primary}'
  field:
    backgroundColor: '{colors.light.background}'
    textColor: '{colors.light.text}'
    typography: '{typography.body}'
    rounded: '{rounded.field}'
    height: 2.75rem
  field-dark:
    backgroundColor: '{colors.dark.background}'
    textColor: '{colors.dark.text}'
  field-error:
    backgroundColor: '{colors.light.background}'
    textColor: '{colors.light.error}'
    typography: '{typography.note}'
  field-error-dark:
    backgroundColor: '{colors.dark.background}'
    textColor: '{colors.dark.error}'
  article-unread:
    backgroundColor: '{colors.light.background}'
    textColor: '{colors.light.text}'
    typography: '{typography.item-unread}'
  article-unread-dark:
    backgroundColor: '{colors.dark.background}'
    textColor: '{colors.dark.text}'
  article-read:
    backgroundColor: '{colors.light.background}'
    textColor: '{colors.light.text-muted}'
    typography: '{typography.item}'
  article-read-dark:
    backgroundColor: '{colors.dark.background}'
    textColor: '{colors.dark.text-muted}'
  article-read-earlier:
    backgroundColor: '{colors.light.seen-background}'
    textColor: '{colors.light.text-muted}'
    typography: '{typography.item}'
  article-read-earlier-dark:
    backgroundColor: '{colors.dark.seen-background}'
    textColor: '{colors.dark.text-muted}'
  article-source:
    backgroundColor: '{colors.light.background}'
    textColor: '{colors.light.text-muted}'
    typography: '{typography.note}'
  article-source-dark:
    backgroundColor: '{colors.dark.background}'
    textColor: '{colors.dark.text-muted}'
---

# shiome

## Overview

shiome is a personal RSS reader for finding and choosing articles. The name comes from _shiome_, the Japanese word for the line where two currents meet. Seen from above it is one sea in two slightly different tones, and the interface shows the same edge between what arrived since the previous visit and what was there before.

The page is calm and mostly text. Color carries information about articles and is not used as decoration.

## Colors

The interface uses one hue. Roles differ in lightness and chroma, and only errors use a second hue.

- **Primary:** the logo, the title of the open article, the current link, the boundary heading, and the one main action in a view.
- **Text muted:** read articles, feed names, and times.
- **Seen background:** the region of articles from before the previous visit.
- **Selected:** the open article, the current link, and the hovered row. The fill is faint, so the open article and the current link are also underlined.
- **Control border:** the outline of buttons and fields, at least 3:1 against the background.
- **Logo accent:** the lighter half of the mark, used nowhere else.

Every color is an OKLCH value built from a hue, a chroma, and a target contrast:

- Hue: 220 for everything except errors, which use 25.
- Chroma: fixed per role, inside sRGB.
- Lightness: solved, not picked. In the light scheme it is the highest 0.01 step that reaches the target on every surface it is used on, and in the dark scheme the lowest.

| Role              | Target, light | Target, dark |
| ----------------- | ------------- | ------------ |
| text              | 10:1          | 10:1         |
| primary           | 6.5:1         | 7.5:1        |
| text-muted, error | 5.5:1         | 5.5:1        |
| control-border    | 3:1           | 3:1          |
| logo-accent       | 3:1           | 5:1          |

The surfaces are `background`, `selected`, and `seen-background`, and their lightness is fixed. The logo appears only on `background`. `on-primary` equals `background`. `src/styles/tokens.spec.ts` checks the targets, the sRGB gamut, and that this file matches `tokens.css`.

Two facts about an article are shown separately:

- Text color and weight show whether it is read.
- The background shows whether it arrived before the previous visit.

An unread article below the boundary therefore keeps its dark, bold title. Light and dark follow the system setting.

## Typography

The interface uses fonts that come with the operating system, in weights 400 and 700, and no web font is downloaded. The wordmark is drawn as paths, so it looks the same everywhere.

There are two typographic themes, chosen by the `lang` attribute. Text in Japanese uses the `-ja` tokens, and text in every other language uses the default ones. The page takes the interface language, and an article's title, feed name, and excerpt take the article's own, so both themes can appear in one list.

| Theme    | macOS, iOS, iPadOS | Windows      | Android                           | Body line height |
| -------- | ------------------ | ------------ | --------------------------------- | ---------------- |
| Default  | San Francisco      | Segoe UI     | Roboto                            | 1.6              |
| Japanese | Hiragino Sans      | Noto Sans JP | Noto Sans CJK JP, Roboto in Latin | 1.8              |

Other systems, and Windows without Noto Sans JP, use the browser's `sans-serif`. Titles and controls have a line height of 1.5 in both themes, so rows in a mixed list are spaced evenly. Where Japanese meets Latin letters or digits, the browser adds the space (`text-autospace`), so never type one for looks. Before Android 15 the Japanese font has one weight, and the browser synthesizes the bold.

## Layout

- Lists run to the edge of their column, so a selected row fills it.
- Text in the preview is at most 40rem wide.
- Groups are separated by space, without divider lines. The boundary between visits is the curved edge of a filled region.
- Controls are at least 2.75rem high for touch.

## Elevation & Depth

The interface is flat, with no shadows. The open article is marked by a fill and an underline.

## Shapes

Buttons and links in a group are pills. Fields have a small radius. Regions and rows have square corners.

## Voice & Content Strategy

- The interface is in English and Japanese, in short and plain phrases. It follows the browser's preferred languages and falls back to English.
- Every phrase is in `@src/i18n/en.ts` and `@src/i18n/ja.ts`, never in a component.
- Use one word for each object (article, feed, folder) on every screen.
- Buttons name what they do, such as "Mark as read".
- The "Read more" link always opens the original site in a new tab.
- An error says what to do next.

## Components

Components are in `src/components/` and their CSS variables are in `@src/styles/tokens.css`. Run `pnpm dev` and open `/catalog` to see them in both color schemes.

- **Logo:** `@src/components/logo.tsx`, which shows `src/assets/logo.svg`, the mark and the wordmark in one file that the README also uses. The file holds its own light and dark colors. `public/favicon.svg` uses the paths of the mark
- **Button, ExternalLink:** `@src/components/button.tsx`
- **Page:** `@src/components/page.tsx`, the main region and its heading
- **LinkGroup:** `@src/components/link-group.tsx`, for navigation and for filters held in the URL
- **Field:** `@src/components/field.tsx`, with space reserved for its error
- **ArticleList, ArticleRow, EarlierArticles:** `@src/components/article-list.tsx`
- **ArticlePreview:** `@src/components/article-preview.tsx`
- **FeedList, FeedRow:** `@src/components/feed-list.tsx`

## Do's and Don'ts

- Do change a token here and in `tokens.css` together.
- Do change how a component looks through a variant prop. Components accept no `class` or `style`, and lint rejects them.
- Do add a component only when a screen needs it, and add it to the catalog.
- Do meet WCAG 2.2 AA in both color schemes.
- Do put `role="list"` on a list without markers. The reset removes the markers, and Safari otherwise stops announcing it as a list.
- Do pass the article's language, so titles and excerpts get the right typographic theme and are read out correctly.
- Don't show a state by color alone.
- Don't use more than one primary button in a view.
- Don't draw a thin wavy line on its own. The curve is always the edge of a filled region.
- Don't color part of the wordmark. It then reads as two words.
- Don't use the curved edge for anything other than the boundary between visits.
- Don't change a row's size when it is selected or hovered.
