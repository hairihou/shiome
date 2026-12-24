import { For } from 'solid-js';
import styles from './LinkGroup.module.css';

export type LinkGroupItem = { href: string; label: string };

export function LinkGroup(props: {
  label: string;
  items: readonly LinkGroupItem[];
  currentHref: string;
}) {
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
}
