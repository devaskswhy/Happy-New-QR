import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const BackgroundEffects = () => {
    const [balloons, setBalloons] = useState([]);
    const canvasRef = useRef(null);
    const ripplesRef = useRef([]);

    // Init Balloons
    useEffect(() => {
        const colors = ['#FF4136', '#FFD700', '#0074D9', '#2ECC40', '#B10DC9'];
        const newBalloons = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            left: Math.random() * 100, // %
            delay: Math.random() * 10,
            duration: 15 + Math.random() * 10,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: 40 + Math.random() * 40 // px
        }));
        setBalloons(newBalloons);
    }, []);

    // Canvas Wave Effect
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let animationFrameId;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const draw = () => {
            // Clear with transparency trail
            ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Update and draw ripples
            for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
                const ripple = ripplesRef.current[i];
                ripple.radius += 3;
                ripple.alpha -= 0.02;

                if (ripple.alpha <= 0) {
                    ripplesRef.current.splice(i, 1);
                } else {
                    ctx.beginPath();
                    ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(255, 215, 0, ${ripple.alpha})`;
                    ctx.lineWidth = 2;
                    ctx.stroke();
                }
            }

            animationFrameId = requestAnimationFrame(draw);
        };
        draw();

        const addRipple = (x, y) => {
            ripplesRef.current.push({ x, y, radius: 0, alpha: 1 });
        };

        const handleInteraction = (e) => {
            const x = e.clientX || (e.touches && e.touches[0].clientX);
            const y = e.clientY || (e.touches && e.touches[0].clientY);
            if (x && y) addRipple(x, y);
        };

        window.addEventListener('mousemove', handleInteraction);
        window.addEventListener('touchstart', handleInteraction);
        window.addEventListener('touchmove', handleInteraction);

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleInteraction);
            window.removeEventListener('touchstart', handleInteraction);
            window.removeEventListener('touchmove', handleInteraction);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {/* Canvas for waves */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-50" />

            {/* Balloons */}
            {balloons.map((b) => (
                <motion.div
                    key={b.id}
                    initial={{ y: '110vh', x: 0 }}
                    animate={{
                        y: '-20vh',
                        x: [0, 20, -20, 0] // Swaying effect
                    }}
                    transition={{
                        duration: b.duration,
                        delay: b.delay,
                        repeat: Infinity,
                        ease: "linear",
                        x: {
                            duration: 3,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut"
                        }
                    }}
                    className="absolute z-0"
                    style={{
                        left: `${b.left}%`,
                        color: b.color
                    }}
                >
                    <svg
                        width={b.size}
                        height={b.size * 1.2}
                        viewBox="0 0 24 30"
                        fill="currentColor"
                        style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))' }}
                    >
                        <path d="M12,0 C5.373,0 0,5.373 0,12 C0,18.627 5.373,24 12,24 C18.627,24 24,18.627 24,12 C24,5.373 18.627,0 12,0 Z M12,24 C11.5,24 11,24.5 11,25 L11,28 C11,28.55 11.45,29 12,29 C12.55,29 13,28.55 13,28 L13,25 C13,24.5 12.5,24 12,24 Z" />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
};

export default BackgroundEffects;
