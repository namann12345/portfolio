import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    children?: ReactNode;
}

export default function SectionHeading({ title, subtitle, children }: SectionHeadingProps) {
    return (
        <div className="mb-12 text-center md:text-left">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 mb-3"
            >
                <span className="w-8 h-1 bg-blue-500 rounded-full"></span>
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    {title}
                </h2>
            </motion.div>

            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-slate-400 text-lg max-w-2xl"
                >
                    {subtitle}
                </motion.p>
            )}
            {children}
        </div>
    );
}
