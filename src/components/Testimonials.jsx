import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Alex Johnson",
        role: "Medical Student",
        content: "This app helped me ace my exams! The study mode is incredible for quick revisions.",
        rating: 5,
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
    },
    {
        name: "Sarah Williams",
        role: "Software Engineer",
        content: "Love the gamification aspects. Maintaining my streak keeps me motivated to learn daily.",
        rating: 5,
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
        name: "David Chen",
        role: "High School Teacher",
        content: "I recommend this to all my students. The detailed analytics help identify weak spots instantly.",
        rating: 5,
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David"
    }
];

const Testimonials = () => {
    return (
        <section id="reviews" className="py-24 bg-slate-100 dark:bg-slate-800/30 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">User Reviews</h2>
                    <p className="text-slate-600 dark:text-slate-400">See what our community has to say.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl relative"
                        >
                            <Quote className="absolute top-6 right-6 text-slate-100 dark:text-slate-800 fill-slate-100 dark:fill-slate-800" size={48} />

                            <div className="flex gap-1 mb-6 text-yellow-500 dark:text-yellow-400">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>

                            <p className="text-slate-600 dark:text-slate-300 mb-6 italic z-10 relative">"{testimonial.content}"</p>

                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    loading="lazy"
                                    className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 select-none"
                                />
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white">{testimonial.name}</h4>
                                    <p className="text-sm text-blue-600 dark:text-blue-400">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
