import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqData = [
    {
        question: "Is the app free to use?",
        answer: "Yes! You can download and use the core features for free. We also offer a premium subscription for ad-free experience and advanced analytics."
    },
    {
        question: "Can I use it offline?",
        answer: "Absolutely. You can download specific topics or quizzes to practice offline when you don't have an internet connection."
    },
    {
        question: "How do I track my progress?",
        answer: "Our detailed analytics dashboard shows your accuracy, weak topics, and learning streak over time to help you improve."
    },
    {
        question: "Can I create my own quizzes?",
        answer: "Currently, we provide curated content from experts. However, a 'Community Mode' is in the roadmap allowing users to create and share quizzes."
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <section id="faq" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Frequently Asked Questions</h2>
                    <p className="text-slate-600 dark:text-slate-400">Got questions? We've got answers.</p>
                </div>

                <div className="space-y-4">
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className={`rounded-2xl border ${activeIndex === index ? 'border-blue-500/50 bg-blue-50/50 dark:bg-slate-800/50' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'} transition-all overflow-hidden`}
                        >
                            <button
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                            >
                                <span className={`font-semibold text-lg ${activeIndex === index ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-slate-200'}`}>
                                    {item.question}
                                </span>
                                <ChevronDown
                                    className={`text-slate-500 transition-transform duration-300 ${activeIndex === index ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''}`}
                                />
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-white/5 pt-4">
                                            {item.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
