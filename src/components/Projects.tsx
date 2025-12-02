import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { Github, ExternalLink, Folder } from 'lucide-react';

const Projects: React.FC = () => {
    return (
        <section id="projects" className="py-20 container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex items-center mb-12 w-full md:w-2/3">
                    <span className="text-accent font-mono text-xl mr-4">03.</span>
                    <h2 className="text-3xl font-bold text-heading whitespace-nowrap">Some Things I've Built</h2>
                    <div className="h-[1px] bg-secondary w-full ml-6"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {resumeData.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            className="glass glass-hover p-6 rounded-lg flex flex-col h-full group"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <Folder className="text-accent" size={40} />
                                <div className="flex space-x-4">
                                    {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-text hover:text-accent transition-colors">
                                            <Github size={20} />
                                        </a>
                                    )}
                                    {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-text hover:text-accent transition-colors">
                                            <ExternalLink size={20} />
                                        </a>
                                    )}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-heading mb-2 group-hover:text-accent transition-colors">
                                {project.title}
                            </h3>

                            <div className="text-text text-sm mb-6 flex-grow">
                                <ul className="space-y-2">
                                    {project.points.slice(0, 3).map((point, i) => (
                                        <li key={i} className="flex items-start">
                                            <span className="text-accent mr-2 mt-1">▹</span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-3 mt-auto">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="text-xs font-mono text-accent/80">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
