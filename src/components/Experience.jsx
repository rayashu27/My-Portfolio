import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const experiences = [
    {
        id: 1,
        role: 'Senior UI/UX Designer',
        company: 'TechFlow Solutions',
        period: '2022 - Present',
        description: 'Leading the design system team, improving product consistency by 40%, and designing core features for the main SaaS platform.'
    },
    {
        id: 2,
        role: 'Product Designer',
        company: 'Creative Studio',
        period: '2020 - 2022',
        description: 'Designed responsive web applications and mobile apps for fintech and healthcare clients. Conducted user research and usability testing.'
    },
    {
        id: 3,
        role: 'UI Designer',
        company: 'Digital Agency X',
        period: '2019 - 2020',
        description: 'Created high-fidelity wireframes, interactive prototypes, and marketing landing pages with high conversion rates.'
    }
];

const skills = [
    'Figma', 'Sketch', 'Adobe XD', 'Prototyping',
    'User Research', 'Design Systems', 'HTML/CSS',
    'Interaction Design', 'Usability Testing'
];

const Experience = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { type: "spring", stiffness: 100, damping: 20 }
        }
    };

    const skillVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { type: "spring", stiffness: 200, damping: 15 }
        }
    };

    return (
        <section className="experience section" id="experience">
            <div className="container">
                <div className="exp-layout">
                    {/* Experience Column */}
                    <motion.div
                        className="exp-column"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                    >
                        <motion.div className="exp-header" variants={itemVariants}>
                            <h2 className="section-title">Experience</h2>
                            <div className="title-divider"></div>
                        </motion.div>

                        <div className="timeline">
                            {experiences.map((exp, index) => (
                                <motion.div
                                    className="timeline-item hover-target"
                                    key={exp.id}
                                    variants={itemVariants}
                                >
                                    <div className="timeline-dot"></div>
                                    <motion.div
                                        className="timeline-content"
                                        whileHover={{ x: 10, boxShadow: "0 10px 30px rgba(17, 24, 39, 0.05)" }}
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                    >
                                        <p className="timeline-period">{exp.period}</p>
                                        <h3 className="timeline-role">{exp.role}</h3>
                                        <p className="timeline-company">{exp.company}</p>
                                        <p className="timeline-desc">{exp.description}</p>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Skills Column */}
                    <motion.div
                        className="skills-column"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                    >
                        <motion.div className="exp-header" variants={itemVariants}>
                            <h2 className="section-title">Skills & Tools</h2>
                            <div className="title-divider"></div>
                        </motion.div>

                        <div className="skills-grid">
                            {skills.map((skill, index) => (
                                <motion.div
                                    className="skill-tag hover-target"
                                    key={skill}
                                    variants={skillVariants}
                                    whileHover={{
                                        y: -4,
                                        backgroundColor: "var(--bg-primary)",
                                        borderColor: "var(--accent-primary)",
                                        boxShadow: "0 4px 12px rgba(17, 24, 39, 0.05)"
                                    }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                    drag
                                    dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                                    dragElastic={0.2}
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            className="education-box mt-lg hover-target"
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <h3 className="timeline-role">B.Des in Interaction Design</h3>
                            <p className="timeline-company">Design Institute of Technology</p>
                            <p className="timeline-period">2015 - 2019</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
