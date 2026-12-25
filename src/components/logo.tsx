import type { JSX } from '@solidjs/web';
import styles from './logo.module.css';
import logo from '../assets/logo.svg';

export const Logo = (): JSX.Element => {
  return <img class={styles.logo} src={logo} alt="shiome" width="186" height="38" />;
};
