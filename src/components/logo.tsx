import styles from './logo.module.css';
import logo from '../assets/logo.svg';

export const Logo = () => {
  return <img class={styles.logo} src={logo} alt="shiome" width="194" height="44" />;
};
