import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    const textVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    return (
        <section className="about section" id="about">
            <div className="container">
                <div className="about-grid">
                    <motion.div
                        className="about-header"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={textVariants}
                    >
                        <h2 className="section-title">Design Philosophy</h2>
                        <div className="title-divider"></div>
                    </motion.div>

                    <motion.div
                        className="about-content"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                    >
                        <motion.p className="about-text" variants={textVariants}>
                            With over 3 years of experience in UI/UX and Product Design, I believe that great design is invisible.
                            It seamlessly bridges the gap between complex business goals and intuitive user needs.
                        </motion.p>
                        <motion.p className="about-text" variants={textVariants}>
                            My approach is deeply rooted in problem-solving. I don't just design interfaces; I design systems and
                            experiences that feel natural, premium, and purpose-driven. Every pixel has a reason, every flow has a story.
                        </motion.p>

                        <motion.div className="metrics-grid" variants={containerVariants}>
                            <motion.div className="metric-card hover-target" whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }} variants={textVariants}>
                                <h3 className="metric-number">3+</h3>
                                <p className="metric-label">Years of Experience</p>
                            </motion.div>
                            <motion.div className="metric-card hover-target" whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }} variants={textVariants}>
                                <h3 className="metric-number">40+</h3>
                                <p className="metric-label">Projects Delivered</p>
                            </motion.div>
                            <motion.div className="metric-card hover-target" whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }} variants={textVariants}>
                                <h3 className="metric-number">100%</h3>
                                <p className="metric-label">Client Satisfaction</p>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
