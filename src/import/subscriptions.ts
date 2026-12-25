import { parseOpml } from 'feedsmith';

export type Subscription = { url: string; title: string; folders: string[] };

type Outline = { text?: string; title?: string; xmlUrl?: string; outlines?: Outline[] };

export const parseSubscriptions = (opml: string): Subscription[] => {
  const subscriptions = new Map<string, Subscription>();

  const collect = (outlines: Outline[], folder: string | undefined): void => {
    for (const outline of outlines) {
      const name = outline.title || outline.text;
      if (outline.xmlUrl) {
        const subscription = subscriptions.get(outline.xmlUrl) ?? {
          url: outline.xmlUrl,
          title: name || outline.xmlUrl,
          folders: [],
        };
        if (folder && !subscription.folders.includes(folder)) {
          subscription.folders.push(folder);
        }
        subscriptions.set(outline.xmlUrl, subscription);
      }
      collect(outline.outlines ?? [], outline.xmlUrl ? folder : name);
    }
  };

  collect(parseOpml(opml).body?.outlines ?? [], undefined);
  return [...subscriptions.values()];
};
