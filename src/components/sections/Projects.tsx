import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const PROJECTS_DATA = [
    {
        title: "AI Autonomous Enterprises Report Generator",
        duration: "Sep 2025 – Nov 2025",
        description: "Developed an AI-powered autonomous reporting system that generates enterprise reports from raw business data. Implemented NLP and Agentic AI to analyze data, extract KPIs, and produce human-readable insights with 85%+ accuracy.",
        tags: ["React", "Python", "Uvicorn", "MongoDB", "NLP", "Agentic AI", "AI Reporting", "Full Stack"],
        github: "https://github.com",
        demo: "#"
    },
    {
        title: "Study Snap",
        duration: "2024",
        description: "An AI-powered learning platform designed for quick study and seamless notes access. Integrated an NLP-based chatbot to handle student queries and smart content delivery efficiently.",
        tags: ["AI", "NLP", "Chatbot", "Learning Platform", "Web App"],
        github: "https://github.com",
        demo: "#"
    },
    {
        title: "AI - Legal Assistance",
        duration: "2025",
        description: "Built during AI/GenAI training to focus on intelligent legal query assistance. Translates complex legal queries into understandable LLM-based response generation.",
        tags: ["Python", "LLM", "GenAI", "NLP"],
        github: "https://github.com",
        demo: ""
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Projects() {
    return (
        <section id="projects" className="py-20 relative z-10 bg-slate-900/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    title="Featured Projects"
                    subtitle="A showcase of my recent work in AI, Data Analytics, and Full-Stack Development."
                />

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {PROJECTS_DATA.map((project, idx) => (
                        <motion.div
                            key={idx}
                            variants={item}
                            className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-600 transition-all group flex flex-col h-full"
                        >
                            <div className="p-6 flex-grow flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <div className="flex gap-2">
                                        {project.github && (
                                            <a href={project.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                                                <Code size={20} />
                                            </a>
                                        )}
                                        {project.demo && project.demo !== "" && (
                                            <a href={project.demo} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                                                <ExternalLink size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {project.duration && (
                                    <p className="text-sm font-medium text-cyan-500 mb-3">{project.duration}</p>
                                )}

                                <p className="text-slate-400 mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.map((tag, tIdx) => (
                                        <span
                                            key={tIdx}
                                            className="px-2.5 py-1 text-xs font-medium bg-slate-800 text-blue-300 rounded-md border border-slate-700 select-none"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
