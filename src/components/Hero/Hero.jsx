import React from "react";
import styles from "./Hero.module.css";
import heroImage from "../../../react-portfolio/assets/hero/heroImage.png";

export const Hero = () => {
    return <section className={styles.container}>
        <div className={styles.content}>
            <h1 className={styles.title}>Hey, I'm Sakshi!</h1>
            <p className={styles.description}>I am an aspiring Front-end Developer and I love turning ideas into interactive web experiences that feel simple,
                smooth and beautiful to use. Reach out if you'd like to learn more about me and my skills!</p>
                 <a href="mailto:sakshimukherjee2805@gmail.com" className={styles.contactBtn}>Contact Me</a>
        </div>
        <img src={heroImage} alt="hero image of me" className={styles.heroImg}/>
        <div className={styles.topBlur} />
        <div className={styles.bottomBlur} />
    </section>;
};