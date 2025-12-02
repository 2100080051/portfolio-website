import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';

const About: React.FC = () => {
    return (
        <section id="about" className="py-20 container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row items-center gap-12"
            >
                <div className="md:w-1/2">
                    <div className="flex items-center mb-8">
                        <span className="text-accent font-mono text-xl mr-4">01.</span>
                        <h2 className="text-3xl font-bold text-heading whitespace-nowrap">About Me</h2>
                        <div className="h-[1px] bg-secondary w-full ml-6"></div>
                    </div>

                    <div className="text-text space-y-4 text-lg">
                        <p>
                            Hello! My name is {resumeData.personalInfo.name.split(' ')[0]} and I enjoy creating things that live on the internet and in the real world.
                        </p>
                        <p>
                            {resumeData.personalInfo.summary}
                        </p>
                        <p>
                            I am currently pursuing my B.Tech in Artificial Intelligence and Data Science at {resumeData.education[0].institution}.
                        </p>
                    </div>
                </div>

                <div className="md:w-1/2 flex justify-center">
                    <div className="relative group">
                        <div className="absolute top-4 left-4 w-full h-full border-2 border-accent rounded-lg transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                        <div className="relative w-64 h-64 glass glass-hover rounded-lg overflow-hidden">
                            <img
                                src="/profile.jpg"
                                alt="Sri Sai Nikshith Mummidivarapu"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
