import React, {useState} from "react";
import styles from "./Navbar.module.css";
import menuIcon from "../../../react-portfolio/assets/nav/menuIcon.png";
import closeIcon from "../../../react-portfolio/assets/nav/closeIcon.png";

export const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
    <nav className={styles.navbar}>
        <a className={styles.title} href="/">My Portfolio</a>
        <div className={styles.menu}>
            <img className={styles.menuBtn} src={
                menuOpen ? closeIcon : menuIcon
                }
                alt="menu-button"
                onClick={() => setMenuOpen(!menuOpen)}
                />
            <ul className={`${styles.menuitems} ${menuOpen && styles.menuOpen}`}
            onClick={() => setMenuOpen(false)}
            >
                <li>
                    <a href="#about">About</a> 
                </li>
                <li>
                    <a href="#experience">Experience</a> 
                </li>
                <li>
                    <a href="#projects">Projects</a> 
                </li>
                <li>
                    <a href="#contact">Contact</a> 
                </li>
            </ul>
        </div>
    </nav>
    );
};