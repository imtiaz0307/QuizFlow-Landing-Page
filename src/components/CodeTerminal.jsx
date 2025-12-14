import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Circle } from 'lucide-react';

const snippets = [
    {
        language: "javascript",
        code: `const quizFlow = new App();

// Initialize Learning
quizFlow.startDailyChallenge({
  topic: "React Native",
  difficulty: "Hard"
});

// Track Progress
const stats = await user.getAnalytics();
console.log(stats.xp); // 15000+`
    },
    {
        language: "python",
        code: `class User(Player):
    def level_up(self):
        self.xp += 100
        self.streak += 1
        return "New High Score!"

# Gamification Logic
current_user = User("Alex")
current_user.level_up()`
    },
    {
        language: "swift",
        code: `import SwiftUI

struct QuizView: View {
    var body: some View {
        VStack {
            Text("Question 1")
                .font(.title)
            Button("Submit Answer") {
                submit(answer)
            }
        }
    }
}`
    }
];

const CodeTerminal = () => {
    const [currentSnippet, setCurrentSnippet] = useState(0);
    const [displayedCode, setDisplayedCode] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const fullCode = snippets[currentSnippet].code;
        const typingSpeed = isDeleting ? 30 : 30;
        const pauseTime = 2000;

        if (!isDeleting && displayedCode === fullCode) {
            const timeout = setTimeout(() => setIsDeleting(true), pauseTime);
            return () => clearTimeout(timeout);
        }

        if (isDeleting && displayedCode === "") {
            setIsDeleting(false);
            setCurrentSnippet((prev) => (prev + 1) % snippets.length);
            return;
        }

        const timeout = setTimeout(() => {
            setDisplayedCode((prev) =>
                isDeleting ? prev.slice(0, -1) : fullCode.slice(0, prev.length + 1)
            );
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }, [displayedCode, isDeleting, currentSnippet]);

    // Syntax highlighting simulation (basic)
    const highlightCode = (code) => {
        return code.split(/(\s+)/).map((part, index) => {
            if (part.match(/^(const|let|var|class|def|import|struct|var|func|return|await|new)$/)) return <span key={index} className="text-purple-400">{part}</span>;
            if (part.match(/^(quizFlow|App|User|Player|View|Text|Button|VStack)$/)) return <span key={index} className="text-yellow-300">{part}</span>;
            if (part.match(/".*"/)) return <span key={index} className="text-green-400">{part}</span>;
            if (part.match(/\/\/.*/)) return <span key={index} className="text-slate-500">{part}</span>; // Comments
            if (part.match(/[0-9]+/)) return <span key={index} className="text-orange-400">{part}</span>;
            if (part.match(/(\(|\)|{|}|\[|\])/)) return <span key={index} className="text-blue-300">{part}</span>;
            return <span key={index} className="text-slate-200">{part}</span>;
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-lg mx-auto bg-[#1e1e1e] rounded-xl shadow-2xl overflow-hidden border border-slate-700 font-mono text-sm leading-relaxed relative z-20"
        >
            {/* Window Header */}
            <div className="bg-[#2d2d2d] px-4 py-3 flex items-center gap-2 border-b border-slate-700">
                <div className="flex gap-2">
                    <Circle size={10} className="fill-red-500 text-red-500" />
                    <Circle size={10} className="fill-yellow-500 text-yellow-500" />
                    <Circle size={10} className="fill-green-500 text-green-500" />
                </div>
                <div className="flex-1 text-center text-slate-500 text-xs font-medium tracking-wide">
                    editor.{snippets[currentSnippet].language}
                </div>
            </div>

            {/* Code Area */}
            <div className="p-6 min-h-[320px] bg-[#1e1e1e]">
                <pre className="whitespace-pre-wrap font-fira-code">
                    <code>
                        {highlightCode(displayedCode)}
                        <span className="animate-pulse inline-block w-2 h-4 bg-blue-500 align-middle ml-1"></span>
                    </code>
                </pre>
            </div>

            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[80px] rounded-full pointer-events-none" />
        </motion.div>
    );
};

export default CodeTerminal;
