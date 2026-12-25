import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import styles from './button.module.css';
import type { Unstyled } from './unstyled.ts';

type Emphasis = { primary?: boolean };

export const Button = (
  props: Emphasis & Unstyled<JSX.ButtonHTMLAttributes<HTMLButtonElement>>,
): JSX.Element => {
  const attributes = omit(props, 'primary', 'class', 'style');
  return (
    <button
      type="button"
      {...attributes}
      class={[styles.button, { [styles.primary]: props.primary }]}
    />
  );
};

export const ExternalLink = (
  props: Emphasis & { href: string; children: JSX.Element },
): JSX.Element => {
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
};
