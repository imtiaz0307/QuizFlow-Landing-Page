import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Trophy, BarChart2, Star } from 'lucide-react';

const features = [
    {
        icon: <BookOpen size={32} className="text-blue-400" />,
        title: "Study Mode",
        description: "Access thousands of MCQs across various topics. Read, learn, and bookmark important questions for later."
    },
    {
        icon: <Trophy size={32} className="text-yellow-400" />,
        title: "Gamified Learning",
        description: "Earn XP, maintain streaks, and climb the global leaderboards. Learning has never been this fun."
    },
    {
        icon: <BarChart2 size={32} className="text-green-400" />,
        title: "Detailed Analytics",
        description: "Track your performance with in-depth stats. Identify weak areas and improve your scores over time."
    },
    {
        icon: <Star size={32} className="text-purple-400" />,
        title: "Daily Challenges",
        description: "Challenge yourself with daily quizzes to keep your mind sharp and build a learning habit."
    }
];

const Features = () => {
    return (
        <section id="features" className="py-20 bg-slate-100 dark:bg-slate-800/50 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white"
                    >
                        Why Choose Us?
                    </motion.h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Packed with features to enhance your learning experience and help you succeed.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            whileHover={{ y: -10 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className="relative p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all group overflow-hidden shadow-lg hover:shadow-blue-500/10"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150" />

                            <div className="mb-6 bg-slate-50 dark:bg-slate-800 w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-slate-100 dark:group-hover:bg-slate-700 transition-all duration-300 shadow-inner">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{feature.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
