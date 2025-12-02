import React from 'react';
import { resumeData } from '../data/resume';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="py-6 text-center bg-secondary/30">
            <div className="container mx-auto px-6">
                <div className="flex justify-center space-x-6 mb-4">
                    <a href={resumeData.personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-text hover:text-accent transition-colors">
                        <Github size={20} />
                    </a>
                    <a href={resumeData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-text hover:text-accent transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href={`mailto:${resumeData.personalInfo.email}`} className="text-text hover:text-accent transition-colors">
                        <Mail size={20} />
                    </a>
                </div>
                <p className="text-text font-mono text-xs">
                    Designed & Built by {resumeData.personalInfo.name}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
