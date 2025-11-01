import React from "react";
import styles from "./Contact.module.css";
import emailIcon from "../../../react-portfolio/assets/contact/emailIcon.png";
import linkedinIcon from "../../../react-portfolio/assets/contact/linkedinIcon.png";
import githubIcon from "../../../react-portfolio/assets/contact/githubIcon.png";

export const Contact = () => {
    return <footer className={styles.container} id="contact">
        <div className={styles.text}>
            <h2>Contact</h2>
            <p>Feel free to reach out!</p>
        </div>
        <ul className={styles.links}>
            <li className={styles.link}>
                <img src={emailIcon} alt="Email Icon" />
                <a href="mailto:sakshimukherjee2805@gmail.com">sakshimukherjee2805@gmail.com</a>
            </li>
            <li className={styles.link}>
                <img src={linkedinIcon} alt="Linkedin Icon" />
                <a href="https://www.linkedin.com/in/sakshi-mukherjee-b23919242/" target="_blank" rel="noopener noreferrer">linkedin.com/SakshiMukherjee</a>
            </li>
            <li className={styles.link}>
                <img src={githubIcon} alt="Github Icon" />
                <a href="https://github.com/Mukherjee28" target="_blank" rel="noopener noreferrer">github.com/Mukherjee28</a>
            </li>
        </ul>
    </footer>
};