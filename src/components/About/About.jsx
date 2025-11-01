import React from "react";
import styles from "./About.module.css";
import aboutImage from "../../../react-portfolio/assets/about/aboutImage.png";
import cursorIcon from "../../../react-portfolio/assets/about/cursorIcon.png";
import serverIcon from "../../../react-portfolio/assets/about/serverIcon.png";
import uiIcon from "../../../react-portfolio/assets/about/uiIcon.png";

export const About = () => {
    return <section className={styles.container} id="about">
        <h2 className={styles.title}>About</h2>
        <div className={styles.content}><img src={aboutImage} alt="Me standing with my hands in pocket" className={styles.aboutImage} />
            <ul className={styles.aboutItems}>
                <li className={styles.aboutItem}>
                    <img src={cursorIcon} alt="cursor icon" />
                    <div className={styles.aboutItemText}>
                        <h3>Frontend Developer</h3>
                        <p>I am proficient in HTML, CSS, Javascript, React.js, Node.js with experience
                            in building responsive, clean and user-friendly interfaces with focus on usability and accessibility.</p>
                    </div> 
                </li>
                 <li className={styles.aboutItem}>
                    <img src={serverIcon} alt="server icon" />
                    <div className={styles.aboutItemText}>
                        <h3>Databases</h3>
                        <p>I am skilled in MySQL and MongoDB with experience in designing schemas, performing
                            CRUD operations, and ensuring smooth data flow in full-stack apps.</p>
                    </div> 
                </li>
                 <li className={styles.aboutItem}>
                    <img src={uiIcon} alt="UI icon" />
                    <div className={styles.aboutItemText}>
                        <h3>Backend Developer</h3>
                        <p>I work with Python, Java, PHP and REST API's with experience in server-side logic,
                            data handling and integrating backend functionality with front-end systems.</p>
                    </div> 
                </li>
            </ul>
        </div>
    </section>
};