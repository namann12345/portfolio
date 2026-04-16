import { Mail, MapPin, Phone } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

export default function Contact() {
    return (
        <section id="contact" className="py-20 relative z-10 bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    title="Let's Connect!"
                    subtitle="I'm actively looking for internship opportunities in AI/ML, GenAI, Data Analytics, and Full Stack Web Development."
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                    {/* Contact Info */}
                    <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-center">
                        <h3 className="text-3xl font-bold text-white mb-8">Reach Out</h3>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-800 group-hover:bg-blue-600 transition-colors">
                                    <Mail className="text-blue-400 group-hover:text-white transition-colors w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-400 font-medium mb-1">Email</p>
                                    <a href="mailto:naman.gupta_cs.aiml23@gla.ac.in" className="text-white hover:text-blue-400 transition-colors font-medium">
                                        naman.gupta_cs.aiml23@gla.ac.in
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-800 group-hover:bg-purple-600 transition-colors">
                                    <Phone className="text-purple-400 group-hover:text-white transition-colors w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-400 font-medium mb-1">Phone</p>
                                    <a href="tel:+917697958827" className="text-white hover:text-purple-400 transition-colors font-medium">
                                        +91 7697958827
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-800 group-hover:bg-cyan-600 transition-colors">
                                    <MapPin className="text-cyan-400 group-hover:text-white transition-colors w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-400 font-medium mb-1">Location</p>
                                    <p className="text-white font-medium">
                                        Gwalior, India
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="p-8 lg:p-12">
                        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-slate-600"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                                <input
                                    type="email"
                                    placeholder="you@email.com"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-slate-600"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                                <textarea
                                    rows={4}
                                    placeholder="How can we work together?"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-slate-600 resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3 px-6 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-blue-500/20"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
