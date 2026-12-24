import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import styles from './feed-list.module.css';

export function FeedList(props: { children: JSX.Element }) {
  return <ul class={styles.list}>{props.children}</ul>;
}

export function FeedRow(props: {
  title: string;
  url: string;
  folders: readonly string[];
  status: string;
  failed: boolean;
}) {
  return (
    <li class={styles.row}>
      <p class={styles.title}>{props.title}</p>
      <p class={styles.url}>{props.url}</p>
      <div class={styles.details}>
        <ul class={styles.folders}>
          <For each={props.folders}>{(folder) => <li>{folder}</li>}</For>
        </ul>
        <p class={[styles.status, { [styles.failed]: props.failed }]}>{props.status}</p>
      </div>
    </li>
  );
}
