import React from "react";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import styles from "./Experience.module.css";

import htmlPng from "../../../react-portfolio/assets/skills/html.png";
import cssPng from "../../../react-portfolio/assets/skills/css.png";
import reactPng from "../../../react-portfolio/assets/skills/react.png";
import nodePng from "../../../react-portfolio/assets/skills/node.png";
import sqlPng from "../../../react-portfolio/assets/skills/sql.png";
import mongodbPng from "../../../react-portfolio/assets/skills/mongodb.png";
import pythonPng from "../../../react-portfolio/assets/skills/python.png";
import javaPng from "../../../react-portfolio/assets/skills/java.png";
import phpPng from "../../../react-portfolio/assets/skills/php.png";

const skillImageByPath = {
    "skills/html.png": htmlPng,
    "skills/css.png": cssPng,
    "skills/react.png": reactPng,
    "skills/node.png": nodePng,
    "skills/sql.png": sqlPng,
    "skills/mongodb.png": mongodbPng,
    "skills/python.png": pythonPng,
    "skills/java.png": javaPng,
    "skills/php.png": phpPng,
};

import deloittePng from "../../../react-portfolio/assets/history/deloitte.png";
import motioncutPng from "../../../react-portfolio/assets/history/motioncut.png";
import rinexPng from "../../../react-portfolio/assets/history/rinex.png";

const historyImageByPath = {
    "history/deloitte.png": deloittePng,
    "history/motioncut.png": motioncutPng,
    "history/rinex.png": rinexPng,
};

export const Experience = () => {
    return <section className={styles.container} id="experience">
        <h2 className={styles.title}>Experience</h2>
        <div className={styles.content}>
            <div className={styles.skills}>{
                skills.map((skill, id)=> {
                    return (
                    <div key={id} className={styles.skill}>
                        <div className={styles.skillImageContainer}><img src={skillImageByPath[skill.imageSrc]} alt={skill.title} />
                        </div>
                        <p>{skill.title}</p>
                    </div>
                    );
                    })}
                    </div>
            <ul className={styles.history}>
                {history.map((historyItem, id)=> {
                        return (
                        <li key={id} className={styles.historyItem}>
                            <img src={historyImageByPath[historyItem.imageSrc]} alt={`${historyItem.organisation} Logo`} />
                            <div className={styles.historyItemDetails}>
                                <h3>{`${historyItem.role}, ${historyItem.organisation}`}</h3>
                                <p>{`${historyItem.startDate} - ${historyItem.endDate}`}</p>
                                <ul>
                                    {historyItem.experiences.map((experience, id)=>{
                                    return <li key={id}>{experience}</li>;
                                    })}
                                </ul>
                            </div>
                        </li>
                )})
                }
            </ul>
        </div>
    </section>
};