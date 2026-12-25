import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';
import styles from './feed-list.module.css';

export const FeedList = (props: { children: JSX.Element }): JSX.Element => {
  return <ul role="list">{props.children}</ul>;
};

export const FeedRow = (props: {
  title: string;
  url: string;
  folders: readonly string[];
  status: string;
  failed: boolean;
}): JSX.Element => {
  return (
    <li class={styles.row}>
      <p class={styles.title}>{props.title}</p>
      <p class={styles.url}>{props.url}</p>
      <div class={styles.details}>
        <Show when={props.folders.length > 0}>
          <ul role="list" class={styles.folders}>
            <For each={props.folders}>{(folder) => <li>{folder}</li>}</For>
          </ul>
        </Show>
        <p class={[styles.status, { [styles.failed]: props.failed }]}>{props.status}</p>
      </div>
    </li>
  );
};
