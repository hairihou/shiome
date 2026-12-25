import { ParseError } from 'feedsmith';
import { describe, expect, it } from 'vite-plus/test';
import { parseSubscriptions } from './subscriptions.ts';

const opml = (body: string): string => `<opml version="1.0"><head/><body>${body}</body></opml>`;

describe('parseSubscriptions', () => {
  it('reads feeds inside and outside folders', () => {
    const body =
      '<outline text="Dev"><outline text="A &amp; B" xmlUrl="https://a.example/rss"/></outline><outline text="C" xmlUrl="https://c.example/rss"/>';

    expect(parseSubscriptions(opml(body))).toEqual([
      { url: 'https://a.example/rss', title: 'A & B', folders: ['Dev'] },
      { url: 'https://c.example/rss', title: 'C', folders: [] },
    ]);
  });

  it('merges a feed listed in several folders', () => {
    const feed = '<outline text="A" xmlUrl="https://a.example/rss"/>';
    const body = `<outline text="Dev">${feed}</outline><outline text="Web">${feed}</outline>`;

    expect(parseSubscriptions(opml(body))).toEqual([
      { url: 'https://a.example/rss', title: 'A', folders: ['Dev', 'Web'] },
    ]);
  });

  it('uses the URL when a feed has no title', () => {
    expect(parseSubscriptions(opml('<outline xmlUrl="https://a.example/rss"/>'))).toEqual([
      { url: 'https://a.example/rss', title: 'https://a.example/rss', folders: [] },
    ]);
  });

  it('returns nothing when no outline is a feed', () => {
    expect(parseSubscriptions(opml('<outline text="Dev"/>'))).toEqual([]);
  });

  it('throws when the file is not OPML', () => {
    expect(() => parseSubscriptions('<html></html>')).toThrow(ParseError);
  });
});
