const feeds = (count: number): string => (count === 1 ? '1 feed' : `${count} feeds`);
const articles = (count: number): string => (count === 1 ? '1 article' : `${count} articles`);

export const en = {
  'navigation.label': 'Main',
  'articles.title': 'Articles',
  'articles.empty': 'No articles yet. <feeds>Import feeds</feeds>',
  'articles.unread': 'Unread',
  'articles.earlier': 'Previous visit ended here',
  'preview.separator': ', ',
  'preview.openOriginal': 'Read more',
  'feeds.title': 'Feeds',
  'notFound.title': 'Page not found',
  'notFound.openArticles': 'Open the article list',
  'import.heading': 'Import OPML',
  'import.file': 'OPML file',
  'import.noFeeds': 'This file has no feeds. Choose another file',
  'import.notOpml': 'This file cannot be read as OPML. Choose an exported file',
  'import.progress': 'Check progress',
  'import.check': 'Check the feeds',
  'import.showAll': 'Show all',
  'import.showFailed': 'Show only failed feeds',
  'import.found': (count: number): string => `${feeds(count)} found`,
  'import.checking': (count: number): string => `Checking ${feeds(count)}`,
  'import.allFetched': (count: number): string => `Fetched all ${feeds(count)}`,
  'import.someFailed': (fetched: number, failed: number): string =>
    `Fetched ${feeds(fetched)}. ${feeds(failed)} could not be fetched`,
  'outcome.checking': 'Checking',
  'outcome.ok': articles,
  'outcome.httpError': (status: number): string => `The site returned an error (${status})`,
  'outcome.unreachable': 'Cannot connect to the site',
  'outcome.timedOut': 'The site did not respond',
  'outcome.tooLarge': 'The feed is too large',
  'outcome.notFeed': 'Cannot be read as a feed',
  'outcome.invalidUrl': 'The URL is not valid',
  'outcome.checkFailed': 'The check failed. Check again',
};

export type Dictionary = typeof en;
