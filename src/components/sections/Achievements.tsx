import { motion } from 'framer-motion';
import { Award, Users } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const CERTIFICATIONS = [
    "Certified in Generative AI by Microsoft",
    "MongoDB for Manufacturing – MongoDB",
    "Python Programming – HackerRank"
];

const LEADERSHIP = [
    "Coordinated ORIENTATION (Cultural Fest, GLA, September 2024)",
    "Participated in GPL (Sports Fest, Cricket League in GLA, February 2024)"
];

export default function Achievements() {
    return (
        <section id="achievements" className="py-20 relative z-10 bg-slate-900/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    title="Certifications & Leadership"
                    subtitle="Continuous learning and active participation in co-curricular activities."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                    {/* Certifications */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-blue-500/10 rounded-lg">
                                <Award className="w-6 h-6 text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Certifications</h3>
                        </div>

                        <ul className="space-y-4">
                            {CERTIFICATIONS.map((cert, idx) => (
                                <li key={idx} className="flex flex-start p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors">
                                    <span className="text-slate-300 font-medium">{cert}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Leadership */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-purple-500/10 rounded-lg">
                                <Users className="w-6 h-6 text-purple-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Leadership & Activities</h3>
                        </div>

                        <ul className="space-y-4">
                            {LEADERSHIP.map((item, idx) => (
                                <li key={idx} className="flex flex-start p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors">
                                    <span className="text-slate-300 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
