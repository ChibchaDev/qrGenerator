import styles from './Header.module.css'
import { NavLink } from 'react-router'
import { Link } from './Link.jsx'

export function Header(){
    return(
        <header>
        <h1>QR GENERATOR PRO</h1>
        <nav className={styles.navHeader}>
          <NavLink to="/">Generator</NavLink>
          <NavLink to="/mycodes">My Codes</NavLink>
          <NavLink to="/templates">Templates</NavLink>
        </nav>
      </header>
    )
}