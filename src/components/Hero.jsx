import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const Hero = () => {
    useEffect(() => {
        // Intense initial burst
        const duration = 5000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 80 * (timeLeft / duration);
            // Dual emitter
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.4), y: Math.random() - 0.2 },
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.6, 0.9), y: Math.random() - 0.2 },
            });
        }, 200);

        // Periodic random fireworks
        const randomFirework = setInterval(() => {
            confetti({
                ...defaults,
                particleCount: 100,
                origin: { x: Math.random(), y: Math.random() * 0.5 },
                colors: ['#FFD700', '#FF0000', '#00FF00', '#0000FF']
            });
        }, 2000);

        return () => {
            clearInterval(interval);
            clearInterval(randomFirework);
        }
    }, []);

    return (
        <div className="relative z-10 text-center py-12 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)] mb-4 animate-gradient-x leading-tight">
                    Happy New Year<br />from<br />Dev Upadhyay!
                </h1>
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-8xl md:text-9xl font-black text-white tracking-widest drop-shadow-2xl"
                >
                    2026
                </motion.div>
            </motion.div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="mt-6 text-xl md:text-2xl text-gray-300 font-light"
            >
                A fresh start awaits. What is your dream?
            </motion.p>
        </div>
    );
};

export default Hero;
