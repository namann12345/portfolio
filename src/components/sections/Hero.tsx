import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Code, Users } from 'lucide-react';

const ROLES = [
    "AI/ML Developer",
    "GenAI Enthusiast",
    "React Developer",
    "Data Analyst"
];

export default function Hero() {
    const [currentRole, setCurrentRole] = useState(0);
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const role = ROLES[currentRole];

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                setText(role.substring(0, text.length + 1));
                if (text.length === role.length) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                setText(role.substring(0, text.length - 1));
                if (text.length === 0) {
                    setIsDeleting(false);
                    setCurrentRole((prev) => (prev + 1) % ROLES.length);
                }
            }
        }, isDeleting ? 50 : 100);

        return () => clearTimeout(timeout);
    }, [text, isDeleting, currentRole]);

    return (
        <section id="home" className="min-h-screen relative flex items-center pt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center sm:text-left max-w-3xl mx-auto sm:mx-0">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-blue-400 font-semibold tracking-wide uppercase text-sm md:text-base mb-3">
                            Hello there, I'm
                        </h2>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
                            Naman Gupta
                        </h1>

                        <div className="h-12 mb-6">
                            <h3 className="text-2xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 inline-block">
                                {text}<span className="animate-pulse">|</span>
                            </h3>
                        </div>

                        <p className="text-slate-400 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl">
                            Passionate Computer Science student specializing in AI, ML, GenAI, NLP, and full-stack development. Building intelligent applications and responsive web interfaces.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center sm:justify-start">
                            <a
                                href="#projects"
                                className="group w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all flex items-center justify-center gap-2 transform hover:scale-105"
                            >
                                View Projects
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </a>

                            <a
                                href="/resume.pdf"
                                target="_blank"
                                className="w-full sm:w-auto px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-full font-medium transition-all flex items-center justify-center gap-2 transform hover:scale-105"
                            >
                                Download Resume
                                <Download size={18} />
                            </a>
                        </div>

                        <div className="flex items-center gap-6 mt-12 justify-center sm:justify-start">
                            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                                <Users size={24} />
                            </a>
                            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                                <Code size={24} />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator animation */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <span className="text-slate-500 text-sm mb-2">Scroll</span>
                <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center p-1">
                    <motion.div
                        className="w-1.5 h-1.5 bg-slate-400 rounded-full"
                        animate={{
                            y: [0, 16, 0],
                            opacity: [1, 0, 1]
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
            </motion.div>
        </section>
    );
}
