import { motion } from 'framer-motion';
import { Code, GraduationCap, Sparkles } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const HIGHLIGHTS = [
    {
        icon: <GraduationCap className="w-6 h-6 text-blue-400" />,
        title: "Education",
        description: "B.Tech CSE (AIML & IoT) at GLA University"
    },
    {
        icon: <Code className="w-6 h-6 text-purple-400" />,
        title: "Development",
        description: "React, FastAPI, Node.js & modern web"
    },
    {
        icon: <Sparkles className="w-6 h-6 text-cyan-400" />,
        title: "AI & Data",
        description: "GenAI, LLMs, NLP, and Data Analytics"
    }
];

export default function About() {
    return (
        <section id="about" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    title="About Me"
                    subtitle="Get to know my academic background, interests, and what drives my passion for technology."
                />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                    <motion.div
                        className="md:col-span-7"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                            <p>
                                Hello! I am <strong className="text-white">Naman Gupta</strong>, a dedicated Computer Science student based in Gwalior, India. I am currently pursuing my B.Tech with a specialization in Artificial Intelligence, Machine Learning, and IoT.
                            </p>
                            <p>
                                My fundamental interest lies at the intersection of <strong className="text-white">AI/ML</strong> and <strong className="text-white">Full-Stack Development</strong>. I am deeply passionate about building real-world solutions that range from intelligent AI-powered applications utilizing large language models to sleek, responsive web interfaces.
                            </p>
                            <p>
                                I consider myself a quick learner and a highly collaborative team player. As I approach my graduation in June 2027, I am eagerly looking for internship opportunities where I can apply my problem-solving abilities, learn from industry professionals, and contribute to innovative projects.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        className="md:col-span-5 grid grid-cols-1 gap-6"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        {HIGHLIGHTS.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-2xl flex items-start gap-4 hover:border-slate-700 hover:bg-slate-800/50 transition-colors"
                            >
                                <div className="p-3 bg-slate-950 rounded-xl">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold text-xl mb-1">{item.title}</h3>
                                    <p className="text-slate-400">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
