import type { JSX } from '@solidjs/web';
import styles from './page.module.css';

export const Page = (props: { heading: string; children: JSX.Element }): JSX.Element => {
  return (
    <main class={styles.page}>
      <h1 class={styles.heading}>{props.heading}</h1>
      {props.children}
    </main>
  );
};
