import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight, Sparkles } from 'lucide-react';
import CodeTerminal from './CodeTerminal';

const Hero = () => {
    const [downloading, setDownloading] = useState(false)
    const downloadApp = () => {
        setDownloading(true)
        const anchorTag = document.createElement('a')
        anchorTag.href = '/quizflow.apk'
        anchorTag.download = 'quizflow.apk'
        anchorTag.click()
        setDownloading(false)
    }
    return (
        <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-900 py-40 transition-colors duration-300">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
                <div className="absolute top-[40%] right-[10%] w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full mix-blend-screen animate-pulse delay-1000" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 mb-6 shadow-sm dark:shadow-none"
                        >
                            <Sparkles size={16} className="text-yellow-500 dark:text-yellow-400" />
                            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">#1 Quiz App for Developers</span>
                        </motion.div>

                        <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight text-slate-900 dark:text-white">
                            Master Your <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-500 dark:to-pink-500">
                                Knowledge Instantly
                            </span>
                        </h1>

                        <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            The ultimate quiz application designed to help you learn faster, practice daily, and track your progress with analytics.
                        </p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25" onClick={downloadApp} disabled={downloading}>
                                <Download size={20} />
                                {downloading ? "Downloading..." : "Download App"}
                            </button>
                            {/* <button className="px-8 py-4 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 backdrop-blur-sm">
                                Learn More
                                <ChevronRight size={20} />
                            </button> */}
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 relative perspective-1000 w-full max-w-lg"
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <CodeTerminal />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
