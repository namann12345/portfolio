import { Code, Users, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-950 border-t border-slate-800 py-12 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center text-slate-400">
                    <div className="mb-4 md:mb-0 text-center md:text-left">
                        <p className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
                            Naman Gupta
                        </p>
                        <p className="text-sm">Built with passion for AI & innovation.</p>
                    </div>

                    <div className="flex space-x-6 mb-4 md:mb-0">
                        <a href="https://github.com/namann12345" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <span className="sr-only">GitHub</span>
                            <Code className="h-6 w-6" />
                        </a>
                        <a href="https://www.linkedin.com/in/naman-gupta-1587ab289/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <span className="sr-only">LinkedIn</span>
                            <Users className="h-6 w-6" />
                        </a>
                        <a href="mailto:naman.gupta_cs.aiml23@gla.ac.in" className="hover:text-white transition-colors">
                            <span className="sr-only">Email</span>
                            <Mail className="h-6 w-6" />
                        </a>
                    </div>

                    <div className="text-sm text-center md:text-right">
                        <p>&copy; 2026 Naman Gupta.</p>
                        <p>All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
