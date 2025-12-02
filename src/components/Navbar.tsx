import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Experience', to: 'experience' },
        { name: 'Projects', to: 'projects' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link to="hero" smooth={true} duration={500} className="cursor-pointer text-accent font-mono text-xl font-bold">
                    &lt;SN /&gt;
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link, index) => (
                        <Link
                            key={index}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            className="text-text hover:text-accent cursor-pointer transition-colors font-mono text-sm"
                        >
                            <span className="text-accent mr-1">0{index + 1}.</span> {link.name}
                        </Link>
                    ))}
                    <a
                        href="/resume.pdf" // Placeholder
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-accent text-accent px-4 py-2 rounded hover:bg-accent/10 transition-colors font-mono text-sm"
                    >
                        Resume
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-accent">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="fixed inset-0 top-0 right-0 w-3/4 h-screen bg-secondary shadow-2xl md:hidden flex flex-col items-center justify-center space-y-8 z-40 ml-auto"
                >
                    <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-accent">
                        <X size={30} />
                    </button>
                    {navLinks.map((link, index) => (
                        <Link
                            key={index}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            onClick={() => setIsOpen(false)}
                            className="text-text hover:text-accent cursor-pointer text-lg font-mono"
                        >
                            <span className="text-accent block text-center text-sm mb-1">0{index + 1}.</span>
                            {link.name}
                        </Link>
                    ))}
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
