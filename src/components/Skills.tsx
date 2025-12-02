import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';

const Skills: React.FC = () => {
    return (
        <section id="skills" className="py-20 container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex items-center mb-12 w-full md:w-2/3">
                    <span className="text-accent font-mono text-xl mr-4">02.</span>
                    <h2 className="text-3xl font-bold text-heading whitespace-nowrap">Where I've Worked & Skills</h2>
                    <div className="h-[1px] bg-secondary w-full ml-6"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Experience Column */}
                    <div>
                        <h3 className="text-xl font-bold text-heading mb-6">Experience</h3>
                        <div className="space-y-8">
                            {resumeData.experience.map((exp, index) => (
                                <div key={index} className="glass glass-hover p-6 rounded-lg">
                                    <h4 className="text-lg font-bold text-heading">{exp.role}</h4>
                                    <p className="text-accent font-mono text-sm mb-2">@ {exp.company}</p>
                                    <p className="text-text text-sm mb-4">{exp.duration}</p>
                                    <ul className="space-y-2">
                                        {exp.points.map((point, i) => (
                                            <li key={i} className="text-text text-sm flex items-start">
                                                <span className="text-accent mr-2">▹</span>
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skills Column */}
                    <div>
                        <h3 className="text-xl font-bold text-heading mb-6">Technical Skills</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {Object.entries(resumeData.skills).map(([category, skills]) => (
                                <div key={category} className="mb-6">
                                    <h4 className="text-accent font-mono text-sm mb-3 capitalize">{category.replace(/([A-Z])/g, ' $1').trim()}</h4>
                                    <ul className="space-y-2">
                                        {skills.map((skill, i) => (
                                            <li key={i} className="text-text text-sm flex items-center">
                                                <span className="text-accent mr-2">▹</span>
                                                {skill}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
