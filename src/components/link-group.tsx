import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import styles from './link-group.module.css';

export type LinkGroupItem = { href: string; label: string };

export const LinkGroup = (props: {
  label: string;
  items: readonly LinkGroupItem[];
  currentHref: string;
}): JSX.Element => {
  return (
    <nav aria-label={props.label} class={styles.group}>
      <For each={props.items}>
        {(item) => (
          <a
            href={item.href}
            class={styles.link}
            aria-current={item.href === props.currentHref ? 'page' : undefined}
          >
            {item.label}
          </a>
        )}
      </For>
    </nav>
  );
};
