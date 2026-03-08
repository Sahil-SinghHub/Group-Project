"use client";

import { useEffect, useRef, useState } from "react";
import EKGLine from "./EKGLine";

interface HeroProps {
    totalRecords: number;
}

const BADGES = [
    { label: "Records Analyzed", value: "~4,500", color: "var(--accent-red)" },
    { label: "Risk Variables", value: "13", color: "var(--accent-teal)" },
    { label: "Interactive Dashboards", value: "3", color: "var(--accent-amber)" },
    { label: "Smartbridge Research", value: "2024", color: "var(--accent-violet)" },
];

export default function Hero({ totalRecords }: HeroProps) {
    const heroRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const [headingVisible, setHeadingVisible] = useState(false);
    const [subVisible, setSubVisible] = useState(false);
    const [badgesVisible, setBadgesVisible] = useState(false);

    // Particle canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", resize);

        const particles = Array.from({ length: 120 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            r: Math.random() * 2 + 0.5,
            alpha: Math.random() * 0.6 + 0.1,
            hue: Math.random() > 0.6 ? 350 : 185,
        }));

        let animFrameId: number;
        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, ${p.alpha})`;
                ctx.fill();

                // Draw connections
                particles.forEach((p2) => {
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `hsla(350, 80%, 60%, ${0.06 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                });
            });
            animFrameId = requestAnimationFrame(draw);
        };
        draw();
        return () => {
            cancelAnimationFrame(animFrameId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    // Staggered reveal
    useEffect(() => {
        const t1 = setTimeout(() => setHeadingVisible(true), 300);
        const t2 = setTimeout(() => setSubVisible(true), 1400);
        const t3 = setTimeout(() => setBadgesVisible(true), 2000);
        return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }, []);

    const headline = "Every 33 seconds,";
    const headline2 = "a heart stops.";

    return (
        <section
            ref={heroRef}
            id="hero"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-grid"
            style={{ background: "var(--bg-deep)" }}
        >
            {/* Particle canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 pointer-events-none"
                style={{ opacity: 0.6 }}
            />

            {/* Red center glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(230,57,70,0.12) 0%, transparent 70%)",
                }}
            />

            {/* Noise overlay */}
            <div className="noise-overlay" />

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
                {/* Label */}
                <div
                    className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full"
                    style={{
                        border: "1px solid rgba(230,57,70,0.3)",
                        background: "rgba(230,57,70,0.08)",
                        fontFamily: "var(--font-dm-mono)",
                        fontSize: "11px",
                        color: "var(--accent-red)",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        opacity: headingVisible ? 1 : 0,
                        transform: headingVisible ? "translateY(0)" : "translateY(-10px)",
                        transition: "all 0.6s ease",
                    }}
                >
                    <span className="heart-pulse">❤</span>
                    Smartbridge Research Project · {totalRecords.toLocaleString()} Lives Analyzed
                </div>

                {/* Headline */}
                <h1
                    ref={headingRef}
                    style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "clamp(3rem, 10vw, 8rem)",
                        fontWeight: 700,
                        lineHeight: 1.0,
                        letterSpacing: "-0.02em",
                        color: "var(--text-primary)",
                        opacity: headingVisible ? 1 : 0,
                        transform: headingVisible ? "translateY(0) rotateX(0deg)" : "translateY(60px) rotateX(-20deg)",
                        transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
                        perspective: "800px",
                    }}
                >
                    <span style={{ display: "block" }}>{headline}</span>
                    <span
                        style={{
                            display: "block",
                            color: "var(--accent-red)",
                            textShadow: "0 0 40px rgba(230,57,70,0.4)",
                            fontStyle: "italic",
                        }}
                    >
                        {headline2}
                    </span>
                </h1>

                {/* Sub-copy */}
                <p
                    style={{
                        fontFamily: "var(--font-dm-mono)",
                        fontSize: "clamp(0.8rem, 2vw, 1.05rem)",
                        color: "var(--text-muted)",
                        maxWidth: "680px",
                        margin: "2rem auto 0",
                        lineHeight: 1.7,
                        opacity: subVisible ? 1 : 0,
                        transform: subVisible ? "translateY(0)" : "translateY(20px)",
                        transition: "all 0.9s ease 0.2s",
                    }}
                >
                    A data-driven investigation into the lifestyle factors behind cardiovascular disease —
                    across 4,500 lives, 13 risk variables, and 3 analytical dashboards.
                </p>

                {/* Badges */}
                <div
                    className="flex flex-wrap justify-center gap-3 mt-10"
                    style={{
                        opacity: badgesVisible ? 1 : 0,
                        transition: "opacity 0.6s ease",
                    }}
                >
                    {BADGES.map((badge, i) => (
                        <div
                            key={badge.label}
                            data-cursor="card"
                            className="px-5 py-2.5 rounded-full flex items-center gap-2"
                            style={{
                                background: "rgba(11,17,32,0.8)",
                                border: `1px solid ${badge.color}40`,
                                boxShadow: `0 0 16px ${badge.color}18`,
                                opacity: badgesVisible ? 1 : 0,
                                transform: badgesVisible ? "translateY(0)" : i % 2 === 0 ? "translateX(-30px)" : "translateX(30px)",
                                transition: `all 0.7s ease ${i * 0.1 + 0.2}s`,
                                backdropFilter: "blur(10px)",
                            }}
                        >
                            <span style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem", fontWeight: 700, color: badge.color }}>
                                {badge.value}
                            </span>
                            <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", letterSpacing: "0.08em" }}>
                                {badge.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <div
                    className="mt-12"
                    style={{
                        opacity: badgesVisible ? 1 : 0,
                        transform: badgesVisible ? "translateY(0)" : "translateY(20px)",
                        transition: "all 0.8s ease 0.6s",
                    }}
                >
                    <a
                        href="#story"
                        data-cursor="card"
                        className="magnetic-btn inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-medium"
                        style={{
                            background: "var(--accent-red)",
                            color: "white",
                            fontFamily: "var(--font-dm-mono)",
                            fontSize: "13px",
                            letterSpacing: "0.1em",
                            textDecoration: "none",
                            boxShadow: "0 0 30px rgba(230,57,70,0.35)",
                            transition: "all 0.3s ease",
                            border: "1px solid rgba(230,57,70,0.6)",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.boxShadow = "0 0 50px rgba(230,57,70,0.6)";
                            (e.currentTarget as HTMLElement).style.transform = "scale(1.04)";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(230,57,70,0.35)";
                            (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                        }}
                    >
                        Begin the Story
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 5v14M5 12l7 7 7-7" />
                        </svg>
                    </a>
                </div>
            </div>

            {/* Team credits */}
            <div
                className="absolute bottom-8 right-8 text-right"
                style={{
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: "10px",
                    color: "var(--text-muted)",
                    letterSpacing: "0.05em",
                    opacity: badgesVisible ? 0.7 : 0,
                    transition: "opacity 1s ease 1s",
                }}
            >
                <div>Sahil · Arjun · Sanyam · Pawan</div>
                <div style={{ opacity: 0.5, fontSize: "9px", marginTop: "2px" }}>Smartbridge Project — 2024</div>
            </div>

            {/* EKG line at bottom */}
            <EKGLine />
        </section>
    );
}
