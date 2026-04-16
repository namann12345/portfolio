import { motion } from 'framer-motion';
import { Target, Zap, Briefcase, Lightbulb, TrendingUp, Layers } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const REASONS = [
    {
        icon: <Target className="w-8 h-8 text-blue-400" />,
        title: "AI/ML & GenAI Foundation",
        description: "Strong understanding of deep learning, NLP, and modern LLM pipelines with hands-on technical training."
    },
    {
        icon: <Briefcase className="w-8 h-8 text-purple-400" />,
        title: "Real Internship Experience",
        description: "Practical exposure to software development workflows and data analysis in professional, remote setups."
    },
    {
        icon: <Layers className="w-8 h-8 text-cyan-400" />,
        title: "Full-Stack + AI Capability",
        description: "Able to build end-to-end applications bridging complex backend AI models with seamless React frontends."
    },
    {
        icon: <Zap className="w-8 h-8 text-yellow-400" />,
        title: "Quick, Adaptable Learner",
        description: "Self-driven ability to rapidly pick up new frameworks, libraries, and languages tailored to business needs."
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-emerald-400" />,
        title: "Business-Oriented Problem Solving",
        description: "Focus on creating systems (like automated reporting) that directly improve operational efficiency and KPI tracking."
    },
    {
        icon: <Lightbulb className="w-8 h-8 text-orange-400" />,
        title: "Passion for Innovation",
        description: "Driven by the sheer potential of AI to solve practical challenges and consistently looking for ways to push boundaries."
    }
];

export default function WhyHireMe() {
    return (
        <section id="why-hire-me" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    title="Why Hire Me?"
                    subtitle="The unique value and skills I can bring to your engineering or data team."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                    {REASONS.map((reason, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-slate-900 border border-slate-800 p-8 rounded-2xl flex flex-col items-center text-center hover:border-slate-600 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-cyan-500/10"
                        >
                            <div className="p-4 bg-slate-950 rounded-full mb-6 relative">
                                <div className="absolute inset-0 rounded-full bg-slate-800 animate-ping opacity-20"></div>
                                {reason.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">{reason.title}</h3>
                            <p className="text-slate-400 leading-relaxed">
                                {reason.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
