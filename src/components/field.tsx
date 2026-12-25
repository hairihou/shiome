import type { JSX } from '@solidjs/web';
import { createUniqueId, omit } from 'solid-js';
import styles from './field.module.css';
import type { Unstyled } from './unstyled.ts';

export const Field = (
  props: { label: string; error: string | undefined } & Unstyled<
    Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'aria-describedby' | 'aria-invalid' | 'id'>
  >,
): JSX.Element => {
  const inputId = createUniqueId();
  const errorId = createUniqueId();
  const attributes = omit(props, 'label', 'error', 'class', 'style');
  return (
    <div class={styles.field}>
      <label for={inputId} class={styles.label}>
        {props.label}
      </label>
      <input
        {...attributes}
        id={inputId}
        class={styles.input}
        aria-describedby={errorId}
        aria-invalid={props.error ? 'true' : undefined}
      />
      <p id={errorId} class={styles.error} aria-live="polite">
        {props.error}
      </p>
    </div>
  );
};
