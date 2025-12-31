import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Lock } from 'lucide-react';

const DreamInput = () => {
    const [name, setName] = useState('');
    const [dream, setDream] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate submission - in a real app, this would send data to a backend
        console.log("Submitting dream:", { name, dream });
        setSubmitted(true);
    };

    return (
        <div className="w-full max-w-md mx-auto p-6">
            <AnimatePresence mode="wait">
                {!submitted ? (
                    <motion.form
                        key="form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        onSubmit={handleSubmit}
                        className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl"
                    >
                        <div className="flex items-center gap-2 mb-6 text-yellow-500 justify-center">
                            <Lock size={16} />
                            <span className="text-xs uppercase tracking-wider font-semibold">Private & Confidential</span>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Your Name</label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
                                    placeholder="Who is dreaming?"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Your Dream for 2026</label>
                                <textarea
                                    required
                                    value={dream}
                                    onChange={(e) => setDream(e.target.value)}
                                    rows={4}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all resize-none"
                                    placeholder="I want to..."
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 hover:from-yellow-500 hover:to-yellow-300 text-black font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 mt-2"
                            >
                                <span>Send to Universe</span>
                                <Send size={18} />
                            </motion.button>
                        </div>
                    </motion.form>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-green-500/20 backdrop-blur-md rounded-2xl p-8 border border-green-500/30 text-center"
                    >
                        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/30">
                            <Send className="text-white" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                        <p className="text-gray-200">Your dream for 2026 has been recorded in the stars.</p>
                        <button
                            onClick={() => setSubmitted(false)}
                            className="mt-6 text-sm text-green-300 hover:text-green-200 underline"
                        >
                            Send another
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DreamInput;
