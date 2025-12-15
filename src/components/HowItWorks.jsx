import React from 'react';
import { motion } from 'framer-motion';
import { Download, Library, Target } from 'lucide-react';

const steps = [
    {
        icon: <Download size={40} className="text-white" />,
        title: "Download App",
        description: "Get the app from the website and create your free account.",
        color: "bg-blue-500"
    },
    {
        icon: <Library size={40} className="text-white" />,
        title: "Choose Topic",
        description: "Browse through tens of topics and select what you want to master.",
        color: "bg-purple-500"
    },
    {
        icon: <Target size={40} className="text-white" />,
        title: "Start Quizzing",
        description: "Study topics, take quizzes, and track your progress in real-time.",
        color: "bg-pink-500"
    }
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">How It Works</h2>
                    <p className="text-slate-600 dark:text-slate-400">Mastering a new subject is as easy as 1-2-3.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30 -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative flex flex-col items-center text-center"
                        >
                            <div className={`w-24 h-24 rounded-full ${step.color} shadow-lg shadow-${step.color.split('-')[1]}-500/30 flex items-center justify-center mb-8 relative z-10`}>
                                {step.icon}
                                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white dark:bg-slate-800 border-4 border-slate-50 dark:border-slate-900 flex items-center justify-center text-slate-900 dark:text-white font-bold transition-colors duration-300">
                                    {index + 1}
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">{step.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 max-w-xs">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
