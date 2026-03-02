import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './CustomCursor.css';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
    const [cursorVariant, setCursorVariant] = useState('default');

    useEffect(() => {
        // Check if device supports hover
        if (window.matchMedia('(hover: none)').matches) return;

        const updateMousePosition = (e) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY
            });
        };

        const handleMouseOver = (e) => {
            const target = e.target;
            const isProjectCard = target.closest('.project-card');
            const isClickable = target.tagName.toLowerCase() === 'a' ||
                target.tagName.toLowerCase() === 'button' ||
                target.closest('a') ||
                target.closest('button') ||
                target.classList.contains('hover-target');

            if (isProjectCard) {
                setCursorVariant('project');
            } else if (isClickable) {
                setCursorVariant('hover');
            } else {
                setCursorVariant('default');
            }
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    if (window.matchMedia('(hover: none)').matches) return null;

    const variants = {
        default: {
            x: mousePosition.x - 16,
            y: mousePosition.y - 16,
            width: 32,
            height: 32,
            backgroundColor: 'transparent',
            border: '1px solid rgba(17, 24, 39, 0.4)',
            mixBlendMode: 'normal'
        },
        hover: {
            x: mousePosition.x - 30,
            y: mousePosition.y - 30,
            width: 60,
            height: 60,
            backgroundColor: 'rgba(17, 24, 39, 0.05)',
            border: '1px solid transparent',
            mixBlendMode: 'normal'
        },
        project: {
            x: mousePosition.x - 40,
            y: mousePosition.y - 40,
            width: 80,
            height: 80,
            backgroundColor: 'var(--text-primary)',
            border: 'none',
            mixBlendMode: 'difference'
        }
    };

    return (
        <>
            <motion.div
                className="cursor-dot"
                animate={{
                    x: mousePosition.x - 4,
                    y: mousePosition.y - 4,
                    opacity: cursorVariant === 'project' ? 0 : 1
                }}
                transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
            />
            <motion.div
                className="cursor-outline"
                variants={variants}
                animate={cursorVariant}
                transition={{
                    type: 'spring',
                    damping: 25,
                    stiffness: 250,
                    mass: 0.5
                }}
            >
                {cursorVariant === 'project' && <span className="cursor-text">View</span>}
            </motion.div>
        </>
    );
};

export default CustomCursor;
