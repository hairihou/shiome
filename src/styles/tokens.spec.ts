import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

const design = readFileSync(new URL('../../DESIGN.md', import.meta.url), 'utf8');
const tokens = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');
const logo = readFileSync(new URL('../assets/logo.svg', import.meta.url), 'utf8');

type Scheme = 'light' | 'dark';
type Palette = Map<string, string>;

const surfaces = ['background', 'selected', 'seen-background'];

const minimumContrast: Record<string, Record<Scheme, number>> = {
  text: { light: 10, dark: 10 },
  primary: { light: 6.5, dark: 7.5 },
  'text-muted': { light: 5.5, dark: 5.5 },
  error: { light: 5.5, dark: 5.5 },
  'control-border': { light: 3, dark: 3 },
};

const cssPalettes = (): Record<Scheme, Palette> => {
  const declarations = [
    ...tokens.matchAll(/--color-([\w-]+):\s*light-dark\(\s*(oklch\([^)]+\)),\s*(oklch\([^)]+\))/g),
  ];
  return {
    light: new Map(declarations.map(([, name, light]) => [name, light])),
    dark: new Map(declarations.map(([, name, , dark]) => [name, dark])),
  };
};

const documentedPalette = (scheme: Scheme): Palette => {
  const block = design.match(new RegExp(`^  ${scheme}:\\n((?:    .+\\n)+)`, 'm'))?.[1] ?? '';
  return new Map(
    [...block.matchAll(/^ {4}([\w-]+): '(.+)'$/gm)].map(([, name, value]) => [name, value]),
  );
};

const colorOf = (palette: Palette, name: string): string => {
  const color = palette.get(name);
  if (color === undefined) {
    throw new Error(`Missing color token: ${name}`);
  }
  return color;
};

const logoColors = (scheme: Scheme): string[] => {
  const [light, dark] = logo.split('@media (prefers-color-scheme: dark)');
  return [...{ light, dark }[scheme].matchAll(/oklch\([^)]+\)/g)].map(([color]) => color);
};

const linearRgb = (color: string): number[] => {
  const [lightness, chroma, hue] = [...color.matchAll(/[\d.]+/g)].map(([value]) =>
    Number.parseFloat(value),
  );
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};

const luminance = (color: string): number => {
  const [red, green, blue] = linearRgb(color);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrast = (first: string, second: string): number => {
  const [darker, lighter] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return (lighter + 0.05) / (darker + 0.05);
};

const cssTheme = (
  selector: string,
): Record<'fontFamily' | 'bodyLineHeight', string | undefined> => {
  const block = tokens.split(`${selector} {`)[1]?.split('}')[0] ?? '';
  return {
    fontFamily: block.match(/--font-family: (.+);/)?.[1],
    bodyLineHeight: block.match(/--line-height-body: (.+);/)?.[1],
  };
};

const documentedStyles = [
  ...design.matchAll(
    /^ {2}([\w-]+):\n {4}fontFamily: "(.+)"\n(?: {4}font.+\n)+ {4}lineHeight: (.+)$/gm,
  ),
].map(([, name, fontFamily, lineHeight]) => ({ name, fontFamily, lineHeight }));

describe.each([
  { selector: '[lang]', body: 'body', isInTheme: (name: string): boolean => !name.endsWith('-ja') },
  {
    selector: ':lang(ja)',
    body: 'body-ja',
    isInTheme: (name: string): boolean => name.endsWith('-ja'),
  },
])('$selector typography', ({ selector, body, isInTheme }) => {
  const theme = cssTheme(selector);
  const styles = documentedStyles.filter(({ name }) => isInTheme(name));

  it('uses the font in DESIGN.md', () => {
    expect(styles).toHaveLength(7);
    expect(new Set(styles.map(({ fontFamily }) => fontFamily))).toEqual(
      new Set([theme.fontFamily]),
    );
  });

  it('uses the body line height in DESIGN.md', () => {
    expect(styles.find(({ name }) => name === body)?.lineHeight).toBe(theme.bodyLineHeight);
  });
});

describe.each<Scheme>(['light', 'dark'])('%s colors', (scheme) => {
  const palette = cssPalettes()[scheme];

  it('match DESIGN.md', () => {
    expect(palette.size).toBeGreaterThan(0);
    expect(palette).toEqual(documentedPalette(scheme));
  });

  it('match the logo', () => {
    expect(logoColors(scheme)).toEqual([palette.get('primary'), palette.get('logo-accent')]);
  });

  it.each([...palette])('%s is inside sRGB', (_name, color) => {
    for (const channel of linearRgb(color)) {
      expect(channel).toBeGreaterThanOrEqual(-0.0001);
      expect(channel).toBeLessThanOrEqual(1.0001);
    }
  });

  it.each(
    Object.entries(minimumContrast).flatMap(([name, minimum]) =>
      surfaces.map((surface) => ({ name, surface, minimum: minimum[scheme] })),
    ),
  )('$name on $surface is at least $minimum:1', ({ name, surface, minimum }) => {
    expect(contrast(colorOf(palette, name), colorOf(palette, surface))).toBeGreaterThanOrEqual(
      minimum,
    );
  });

  it('logo-accent on background reaches its target', () => {
    expect(
      contrast(colorOf(palette, 'logo-accent'), colorOf(palette, 'background')),
    ).toBeGreaterThanOrEqual({ light: 3, dark: 5 }[scheme]);
  });

  it('on-primary on primary is at least 4.5:1', () => {
    expect(
      contrast(colorOf(palette, 'on-primary'), colorOf(palette, 'primary')),
    ).toBeGreaterThanOrEqual(4.5);
  });
});
