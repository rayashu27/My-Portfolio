import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth - 0.5) * 40;
            const y = (clientY / window.innerHeight - 0.5) * 40;
            setMousePos({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const scrollToAbout = () => {
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    };

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 40, opacity: 0, filter: 'blur(10px)' },
        visible: {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            transition: {
                type: 'spring',
                damping: 18,
                stiffness: 80,
            },
        },
    };

    const nameVariants = {
        hidden: { y: 60, opacity: 0, rotate: 2 },
        visible: {
            y: 0,
            opacity: 1,
            rotate: 0,
            transition: {
                type: 'spring',
                damping: 15,
                stiffness: 70,
                delay: 0.4
            },
        }
    };

    return (
        <section className="hero section" id="home">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p variants={itemVariants} className="hero-greeting">
                        Hello, I am
                    </motion.p>

                    <motion.h1
                        variants={nameVariants}
                        className="hero-title"
                        style={{
                            x: mousePos.x * 1.5,
                            y: mousePos.y * 1.5,
                            transition: 'transform 0.1s ease-out'
                        }}
                    >
                        Ashutosh Ray<span className="text-accent">.</span>
                    </motion.h1>

                    <motion.h2
                        variants={itemVariants}
                        className="hero-subtitle"
                        style={{
                            x: mousePos.x * 0.8,
                            y: mousePos.y * 0.8,
                            transition: 'transform 0.1s ease-out'
                        }}
                    >
                        UI/UX & Product Designer
                    </motion.h2>

                    <motion.p variants={itemVariants} className="hero-desc">
                        Crafting minimal, user-centric, and high-performing digital experiences.
                        Focused on clarity, hierarchy, and solving complex problems with elegant design.
                    </motion.p>

                    <motion.div variants={itemVariants} className="hero-actions">
                        <a href="#work" className="btn-primary hover-target">View Selected Work</a>
                        <a href="#contact" className="btn-secondary hover-target">Hire Me</a>

                        <motion.button
                            onClick={scrollToAbout}
                            className="scroll-indicator hover-target"
                            aria-label="Scroll down"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.5, duration: 0.5, type: 'spring' }}
                        >
                            <div className="mouse-icon">
                                <motion.div
                                    className="mouse-wheel"
                                    animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                                />
                            </div>
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
