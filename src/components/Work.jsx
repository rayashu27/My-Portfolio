import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Work.css';

const projects = [
    {
        id: 1,
        title: 'Fintech Dashboard',
        category: 'Web App',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        description: 'A comprehensive financial dashboard designed for clarity and data visualization.'
    },
    {
        id: 2,
        title: 'HealthCare Mobile app',
        category: 'iOS / Android',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
        description: 'Patient-centric mobile application streamlining appointment bookings.'
    },
    {
        id: 3,
        title: 'E-commerce Redesign',
        category: 'Web Design',
        image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&w=800&q=80',
        description: 'Modernizing the shopping experience with improved conversion flows.'
    },
    {
        id: 4,
        title: 'SaaS Platform UI',
        category: 'Web App',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
        description: 'Minimalist interface for a complex data management tool.'
    }
];

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            className="project-card hover-target"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            whileHover={{ y: -10, transition: { type: "spring", stiffness: 300, damping: 20 } }}
        >
            <div className="project-image-wrapper">
                <motion.img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                />
                <motion.div
                    className="project-overlay"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.div
                        className="project-view-btn"
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                    >
                        View Case Study <ArrowUpRight size={20} />
                    </motion.div>
                </motion.div>
            </div>
            <div className="project-info">
                <p className="project-category">{project.category}</p>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
            </div>
        </motion.div>
    );
};

const Work = () => {
    return (
        <section className="work section" id="work">
            <div className="container">
                <motion.div
                    className="work-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Selected Work</h2>
                    <div className="title-divider"></div>
                </motion.div>

                <div className="work-grid">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
