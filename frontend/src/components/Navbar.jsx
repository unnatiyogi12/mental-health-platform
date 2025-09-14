import { Link } from "react-router-dom";
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul className={styles['nav-list']}>
        <li className={styles['nav-item']}>
          <Link to="/login" className={styles['nav-link']}>Login</Link>
        </li>
        <li className={styles['nav-item']}>
          <Link to="/signup" className={styles['nav-link']}>Signup</Link>
        </li>
        <li className={styles['nav-item']}>
          <Link to="/mood-logger" className={styles['nav-link']}>Log Mood</Link>
        </li>
        <li className={styles['nav-item']}>
          <Link to="/mood-list" className={styles['nav-link']}>Dashboard</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;