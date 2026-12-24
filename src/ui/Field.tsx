import type { JSX } from '@solidjs/web';
import { createUniqueId, omit } from 'solid-js';
import styles from './Field.module.css';

export function Field(
  props: { label: string; error: string | undefined } & Omit<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    'aria-describedby' | 'aria-invalid' | 'class' | 'id'
  >,
) {
  const inputId = createUniqueId();
  const errorId = createUniqueId();
  const attributes = omit(props, 'label', 'error');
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
}
