import React, { useEffect } from 'react';
import { ArrowUpRight, Github, Linkedin, Twitter, Dribbble } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-revealed');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = document.querySelectorAll('.reveal-up');
        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="footer section" id="contact">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-cta reveal-up">
                        <h2>Let's create something <br /> extraordinary together<span className="text-accent">.</span></h2>
                        <p className="footer-desc mt-4">
                            Feel free to reach out. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                        </p>
                    </div>

                    <div className="footer-contact reveal-up delay-100">
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <input type="text" id="name" placeholder="Name" required />
                                <label htmlFor="name">Name</label>
                            </div>
                            <div className="form-group">
                                <input type="email" id="email" placeholder="Email" required />
                                <label htmlFor="email">Email</label>
                            </div>
                            <div className="form-group">
                                <textarea id="message" placeholder="Message" rows="3" required></textarea>
                                <label htmlFor="message">Message</label>
                            </div>
                            <button type="submit" className="btn-primary hover-target submit-btn">
                                Send Message <ArrowUpRight size={20} />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="footer-middle reveal-up delay-200">
                    <div className="footer-links">
                        <h3 className="footer-heading">Socials</h3>
                        <ul className="social-list">
                            <li>
                                <a href="#" className="social-link hover-target">
                                    <Linkedin size={20} /> LinkedIn
                                </a>
                            </li>
                            <li>
                                <a href="#" className="social-link hover-target">
                                    <Dribbble size={20} /> Dribbble
                                </a>
                            </li>
                            <li>
                                <a href="#" className="social-link hover-target">
                                    <Twitter size={20} /> Twitter
                                </a>
                            </li>
                            <li>
                                <a href="#" className="social-link hover-target">
                                    <Github size={20} /> GitHub
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom reveal-up delay-200">
                    <div className="footer-copy">
                        &copy; {currentYear} Ashutosh Ray. All rights reserved.
                    </div>

                    <div className="footer-back-top hover-target" onClick={scrollToTop}>
                        Back to top <ArrowUpRight size={16} className="back-top-icon" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
