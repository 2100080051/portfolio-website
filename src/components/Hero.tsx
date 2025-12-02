import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { resumeData } from '../data/resume';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="min-h-screen flex flex-col justify-center px-6 container mx-auto pt-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <p className="text-accent font-mono mb-4">Hi, my name is</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-heading via-accent to-accentAlt bg-clip-text text-transparent">
                    {resumeData.personalInfo.name}.
                </h1>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <h2 className="text-4xl md:text-6xl font-bold text-text mb-6 tracking-tight">
                    I build things for the web & AI.
                </h2>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="max-w-2xl"
            >
                <p className="text-text text-lg mb-10 leading-relaxed">
                    {resumeData.personalInfo.summary}
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <Link
                    to="projects"
                    smooth={true}
                    duration={500}
                    className="border border-accent text-accent px-8 py-4 rounded hover:bg-accent/10 transition-colors font-mono cursor-pointer inline-block"
                >
                    Check out my work!
                </Link>
            </motion.div>
        </section>
    );
};

export default Hero;
