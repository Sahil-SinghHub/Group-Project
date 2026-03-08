"use client";

import { useEffect, useRef } from "react";

const INSIGHTS = [
    {
        icon: "🔴",
        number: "1",
        title: "Age is the #1 predictor",
        body: "Heart disease risk spikes dramatically after age 50 — with patients over 60 showing significantly higher prevalence rates across all demographics.",
        color: "var(--accent-red)",
        stat: "30–40%",
        statLabel: "HD rate in 60+ age group",
    },
    {
        icon: "🚬",
        number: "2",
        title: "Smoking + alcohol = compounded risk",
        body: "When both habits are present, cardiovascular risk multiplies. The data shows a multiplicative — not additive — effect on heart disease prevalence.",
        color: "var(--accent-amber)",
        stat: "2×",
        statLabel: "risk multiplier vs. neither",
    },
    {
        icon: "💉",
        number: "3",
        title: "Diabetes significantly amplifies risk",
        body: "Diabetic patients are substantially more likely to also have heart disease, and the stroke correlation is equally alarming.",
        color: "var(--accent-violet)",
        stat: "High",
        statLabel: "diabetes-stroke-HD correlation",
    },
    {
        icon: "🏃",
        number: "4",
        title: "Physical inactivity raises prevalence",
        body: "Sedentary individuals show noticeably higher heart disease rates. A single behavioral change — regular exercise — demonstrates clear protective effects.",
        color: "var(--accent-teal)",
        stat: "↑ HD",
        statLabel: "in sedentary vs. active",
    },
    {
        icon: "🏥",
        number: "5",
        title: "Self-rated health predicts disease",
        body: "People who self-rate their health as \"Poor\" are dramatically more likely to have heart disease. Subjective health assessment is a powerful clinical signal.",
        color: "var(--accent-red)",
        stat: "Poor → HD",
        statLabel: "strong self-assessment link",
    },
];

export default function InsightsSection() {
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observers = cardRefs.current.map((card, i) => {
            if (!card) return null;
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            if (card) {
                                card.style.opacity = "1";
                                card.style.transform = "translateY(0)";
                            }
                        }, i * 120);
                        observer.disconnect();
                    }
                },
                { threshold: 0.1 }
            );
            observer.observe(card);
            return observer;
        });
        return () => { observers.forEach((o) => o?.disconnect()); };
    }, []);

    return (
        <section
            id="insights"
            style={{
                background: "var(--bg-surface)",
                paddingTop: "80px",
                paddingBottom: "80px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* BG glow */}
            <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(230,57,70,0.05) 0%, transparent 70%)",
            }} />

            <div className="w-full max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <span style={{ fontFamily: "var(--font-bebas)", color: "var(--accent-red)", letterSpacing: "0.3em", fontSize: "12px" }}>
                        WHAT THE DATA TOLD US
                    </span>
                    <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, color: "var(--text-primary)", marginTop: "8px" }}>
                        Key <em style={{ color: "var(--accent-red)" }}>Insights</em>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {INSIGHTS.map((insight, i) => (
                        <div
                            key={insight.number}
                            ref={(el) => { cardRefs.current[i] = el; }}
                            data-cursor="card"
                            style={{
                                background: "rgba(4,8,15,0.6)",
                                backdropFilter: "blur(16px)",
                                borderRadius: "16px",
                                border: "1px solid rgba(255,255,255,0.05)",
                                borderLeft: `3px solid ${insight.color}`,
                                padding: "28px",
                                boxShadow: `0 0 30px ${insight.color}14`,
                                opacity: 0,
                                transform: "translateY(40px)",
                                transition: `opacity 0.7s ease, transform 0.7s ease`,
                            }}
                        >
                            <div className="flex items-start gap-4 mb-4">
                                <span style={{ fontSize: "2rem" }}>{insight.icon}</span>
                                <div>
                                    <div style={{
                                        fontFamily: "var(--font-cormorant)",
                                        fontSize: "2.4rem",
                                        fontWeight: 700,
                                        color: insight.color,
                                        lineHeight: 1,
                                    }}>
                                        {insight.stat}
                                    </div>
                                    <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "9px", color: "var(--text-muted)", marginTop: "2px" }}>
                                        {insight.statLabel}
                                    </div>
                                </div>
                            </div>

                            <h3 style={{
                                fontFamily: "var(--font-cormorant)",
                                fontSize: "1.35rem",
                                fontWeight: 700,
                                color: "var(--text-primary)",
                                marginBottom: "10px",
                                lineHeight: 1.25,
                            }}>
                                {insight.title}
                            </h3>

                            <p style={{
                                fontFamily: "var(--font-dm-mono)",
                                fontSize: "11px",
                                color: "var(--text-muted)",
                                lineHeight: 1.8,
                            }}>
                                {insight.body}
                            </p>

                            <div style={{
                                marginTop: "16px",
                                padding: "4px 0",
                                borderTop: "1px solid rgba(255,255,255,0.05)",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                            }}>
                                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: insight.color, display: "inline-block" }} />
                                <span style={{ fontFamily: "var(--font-bebas)", fontSize: "10px", letterSpacing: "0.2em", color: "var(--text-muted)" }}>
                                    FINDING {insight.number} / {INSIGHTS.length}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
