import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const EXPERIENCE_DATA = [
    {
        role: "Web Development Intern",
        company: "ZIDIO DEVELOPMENT, Bangalore (Remote)",
        duration: "June 2025 – Aug 2025",
        responsibilities: [
            "Designed and developed responsive web pages using HTML, CSS, JavaScript, and React.",
            "Worked on frontend components and basic backend integration."
        ]
    },
    {
        role: "Trainee (Job Oriented Value-Added Course)",
        company: "GLA University, Mathura",
        duration: "June 2025 – July 2025",
        responsibilities: [
            "Learned basics of AI, ML, DL, and Python for AI.",
            "Covered GenAI core concepts such as PyTorch, TensorFlow, Keras, and LLMs.",
            "Built a project named \"AI - Legal Assistance\" using Python and LLMs after the training."
        ]
    },
    {
        role: "Data Analyst Intern",
        company: "Skillcred, Pune (Remote)",
        duration: "June 2024 – July 2024",
        responsibilities: [
            "Analyzed OTT platform promotional campaigns using audience engagement metrics.",
            "Delivered actionable insights to improve campaign reach and performance through data-driven analysis."
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    title="Experience"
                    subtitle="My professional internships and specialized training."
                />

                <div className="space-y-6 mt-10">
                    {EXPERIENCE_DATA.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-slate-900/50 backdrop-blur-md border border-slate-800 p-6 md:p-8 rounded-2xl hover:bg-slate-800/50 hover:border-slate-700 transition-all group"
                        >
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                        {exp.role}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-2 text-slate-300 font-medium">
                                        <Briefcase className="w-4 h-4 text-purple-400" />
                                        {exp.company}
                                    </div>
                                </div>
                                <div className="inline-block px-4 py-1.5 rounded-full bg-slate-950 border border-slate-800 text-blue-400 text-sm font-medium w-max">
                                    {exp.duration}
                                </div>
                            </div>

                            <ul className="space-y-3 mt-4">
                                {exp.responsibilities.map((resp, rIdx) => (
                                    <li key={rIdx} className="flex items-start text-slate-400 group-hover:text-slate-300 transition-colors">
                                        <span className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0"></span>
                                        <span className="leading-relaxed">{resp}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
