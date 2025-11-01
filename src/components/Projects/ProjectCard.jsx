import React from "react";
import styles from "./ProjectCard.module.css";
import irisPng from "../../../react-portfolio/assets/projects/iris.png";
import spicePng from "../../../react-portfolio/assets/projects/spice.png";
import truthPng from "../../../react-portfolio/assets/projects/truth.png";

const projectImageByPath = {
    "projects/iris.png": irisPng,
    "projects/spice.png": spicePng,
    "projects/truth.png": truthPng,
};

export const ProjectCard = ({ project }) => {
    const { title, imageSrc, description, skills, report, source } = project;
    
    return (
        <div className={styles.container}>
            <img src={projectImageByPath[imageSrc]} alt={`Image of ${title}`} className={styles.image} />
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            <ul className={styles.skills}>
                {skills.map((skill, skillId) => {
                    return <li key={skillId} className={styles.skill}>{skill}</li>;
                })}
            </ul>
            <div className={styles.links}>
                <a href={report} target="_blank" rel="noopener noreferrer" className={styles.link}>Report</a>
                <a href={source} target="_blank" rel="noopener noreferrer" className={styles.link}>Source</a>
            </div>
        </div>
    );
};