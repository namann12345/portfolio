import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const EDUCATION_DATA = [
    {
        institution: "GLA University, Mathura",
        degree: "Bachelor of Technology in Computer Science (AIML & IoT)",
        score: "CGPA: 6.8",
        date: "Expected Graduation: June 2027",
    },
    {
        institution: "Kendriya Vidyalaya No. 5, Gwalior",
        degree: "Intermediate",
        score: "Percentage: 64%",
        date: "May 2023",
    },
    {
        institution: "Kendriya Vidyalaya No. 5, Gwalior",
        degree: "High School",
        score: "Percentage: 74%",
        date: "May 2021",
    }
];

export default function Education() {
    return (
        <section id="education" className="py-20 relative z-10 bg-slate-900/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    title="Education"
                    subtitle="My academic journey and qualifications."
                />

                <div className="space-y-8 mt-10">
                    {EDUCATION_DATA.map((edu, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative pl-8 md:pl-0"
                        >
                            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2"></div>

                            <div className={`md:flex items-center justify-between w-full ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                <div className="hidden md:block w-5/12"></div>

                                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-4 w-6 h-6 rounded-full bg-blue-500 border-4 border-slate-950 z-10 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-white"></div>
                                </div>

                                <div className="w-full md:w-5/12 ml-4 md:ml-0 bg-slate-900/60 backdrop-blur-sm border border-slate-800 p-6 rounded-2xl hover:border-slate-600 transition-colors">
                                    <div className="flex items-center gap-2 mb-2">
                                        <BookOpen className="w-5 h-5 text-blue-400" />
                                        <span className="text-blue-400 font-medium text-sm">{edu.date}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                                    <p className="text-slate-300 font-medium mb-3">{edu.institution}</p>
                                    <p className="text-slate-400 text-sm">{edu.score}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
