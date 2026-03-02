import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
        if (!menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Work', href: '#work' },
        { name: 'Experience', href: '#experience' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <a href="#" className="nav-logo hover-target">
                    AR<span className="text-accent">.</span>
                </a>

                {/* Desktop Nav */}
                <div className="nav-links desktop-only">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="nav-link hover-target">
                            {link.name}
                        </a>
                    ))}
                    <a href="#contact" className="btn-primary hover-target">
                        Let's Talk
                    </a>
                </div>

                {/* Mobile Nav Toggle */}
                <button
                    className={`hamburger hover-target ${menuOpen ? 'active' : ''} mobile-only`}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>

                {/* Mobile Menu Overlay */}
                <div className={`mobile-menu ${menuOpen ? 'active' : ''}`}>
                    <div className="mobile-nav-links">
                        {navLinks.map((link, index) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="mobile-nav-link hover-target"
                                onClick={toggleMenu}
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="btn-primary hover-target"
                            onClick={toggleMenu}
                            style={{ transitionDelay: `${navLinks.length * 100}ms` }}
                        >
                            Let's Talk
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
