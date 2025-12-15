import React from 'react';
import { Github, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-50 dark:bg-slate-950 py-12 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div>
                        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-600 mb-2">
                            QuizFlow
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                            © {new Date().getFullYear()} QuizFlow. All rights reserved.
                        </p>
                    </div>
                    <div className="mt-8 text-center text-slate-500 dark:text-slate-500 text-sm flex items-center justify-center gap-2">
                        Made with <Heart size={16} className="text-red-500 fill-red-500" /> by <a href="https://github.com/imtiaz0307" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">Imtiaz</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
