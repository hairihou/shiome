import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import styles from './Button.module.css';

type Emphasis = { primary?: boolean };

export function Button(
  props: Emphasis & Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'class'>,
) {
  const attributes = omit(props, 'primary');
  return (
    <button
      type="button"
      {...attributes}
      class={[styles.button, { [styles.primary]: props.primary }]}
    />
  );
}

export function ExternalLink(props: Emphasis & { href: string; children: JSX.Element }) {
  return (
    <a
      href={props.href}
      target="_blank"
      rel="noopener noreferrer"
      class={[styles.button, { [styles.primary]: props.primary }]}
    >
      {props.children}
    </a>
  );
}
