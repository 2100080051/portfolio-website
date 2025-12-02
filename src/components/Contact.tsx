import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="py-20 container mx-auto px-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto"
            >
                <p className="text-accent font-mono mb-4">04. What's Next?</p>
                <h2 className="text-4xl md:text-5xl font-bold text-heading mb-6">Get In Touch</h2>
                <p className="text-text text-lg mb-8">
                    I'm currently looking for new opportunities, and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
                    <a
                        href="tel:+918919111701"
                        className="glass glass-hover px-6 py-3 rounded-lg text-heading font-mono text-sm flex items-center gap-2 hover:text-accent transition-colors"
                    >
                        <span>📞</span> +91 8919111701
                    </a>
                    <a
                        href="mailto:srisainikshithmummidivarapu@gmail.com"
                        className="glass glass-hover px-6 py-3 rounded-lg text-heading font-mono text-sm flex items-center gap-2 hover:text-accent transition-colors"
                    >
                        <span>✉️</span> srisainikshithmummidivarapu@gmail.com
                    </a>
                </div>

                <a
                    href="mailto:srisainikshithmummidivarapu@gmail.com"
                    className="border-2 border-accent text-accent px-8 py-4 rounded-lg hover:bg-accent hover:text-black transition-all duration-300 font-mono inline-block"
                >
                    Say Hello
                </a>
            </motion.div>
        </section>
    );
};

export default Contact;
