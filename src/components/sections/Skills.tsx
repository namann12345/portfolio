import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';

const SKILLS = [
    {
        category: "Technical Skills",
        items: ["Python", "Java", "SQL", "DSA", "HTML", "CSS", "JavaScript", "React", "Node.js"]
    },
    {
        category: "AI / ML / GenAI",
        items: ["Machine Learning", "Deep Learning", "NLP", "Transformers", "Generative AI", "LLMs", "PyTorch", "FastAPI", "Django"]
    },
    {
        category: "Tools & Platforms",
        items: ["Git", "GitHub", "Groq", "AWS (EC2, S3)", "MATLAB", "Docker", "Make.com", "PostgreSQL", "MongoDB"]
    },
    {
        category: "Soft Skills",
        items: ["Effective Communication", "Team Work", "Interpersonal Skills", "Problem Solving", "Adaptability", "Collaboration"]
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemAnim = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
};

export default function Skills() {
    return (
        <section id="skills" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    title="Skills Map"
                    subtitle="My technical toolkit for building intelligent software and responsive web apps."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                    {SKILLS.map((skillGroup, idx) => (
                        <div key={idx} className="bg-slate-900/50 backdrop-blur-md border border-slate-800 p-8 rounded-2xl hover:border-slate-700 transition-colors">
                            <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-3 inline-block">
                                {skillGroup.category}
                            </h3>

                            <motion.div
                                className="flex flex-wrap gap-3"
                                variants={container}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                            >
                                {skillGroup.items.map((skill, sIdx) => (
                                    <motion.div
                                        key={sIdx}
                                        variants={itemAnim}
                                        className="px-4 py-2 bg-slate-950 border border-slate-700 text-slate-300 rounded-lg text-sm font-medium hover:border-blue-500 hover:text-white transition-colors cursor-default"
                                    >
                                        {skill}
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
