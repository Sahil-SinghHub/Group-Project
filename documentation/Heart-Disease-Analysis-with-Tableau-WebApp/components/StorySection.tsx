"use client";

import { useState, useEffect, useRef } from "react";

interface StoryPanel {
    id: string;
    label: string;
}

const PANELS: StoryPanel[] = [
    { id: "gender", label: "Who Is Most at Risk?" },
    { id: "age", label: "The Age Factor" },
    { id: "diabetes", label: "Diabetes: The Hidden Amplifier" },
    { id: "smoking", label: "Smoke, Drink, Risk" },
    { id: "activity", label: "Move More, Risk Less" },
    { id: "genhealth", label: "The General Health Signal" },
];

interface StorySectionProps {
    children: React.ReactNode[];
}

export default function StorySection({ children }: StorySectionProps) {
    const [activePanel, setActivePanel] = useState(0);
    const [progress, setProgress] = useState(0);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            const section = sectionRef.current;
            if (!section) return;
            const rect = section.getBoundingClientRect();
            const totalScrollHeight = section.scrollHeight - window.innerHeight;
            const scrolled = -rect.top;
            const p = Math.max(0, Math.min(1, scrolled / totalScrollHeight));
            setProgress(p);
            setActivePanel(Math.min(PANELS.length - 1, Math.floor(p * PANELS.length)));
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const panelHeight = 100 / PANELS.length;

    return (
        <div
            id="story"
            ref={sectionRef}
            style={{ height: `${PANELS.length * 100}vh`, position: "relative" }}
        >
            {/* Sticky container */}
            <div
                style={{
                    position: "sticky",
                    top: 0,
                    height: "100vh",
                    overflow: "hidden",
                    background: "var(--bg-deep)",
                }}
            >
                {/* Progress bar */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        height: "2px",
                        width: `${progress * 100}%`,
                        background: "linear-gradient(90deg, var(--accent-red), var(--accent-violet))",
                        zIndex: 20,
                        boxShadow: "0 0 8px var(--accent-red)",
                        transition: "width 0.1s linear",
                    }}
                />

                {/* Panel indicators */}
                <div
                    style={{
                        position: "absolute",
                        left: "24px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        zIndex: 20,
                    }}
                >
                    {PANELS.map((panel, i) => (
                        <div
                            key={panel.id}
                            title={panel.label}
                            style={{
                                width: i === activePanel ? "24px" : "6px",
                                height: "6px",
                                borderRadius: "3px",
                                background: i === activePanel ? "var(--accent-red)" : "rgba(255,255,255,0.2)",
                                transition: "all 0.4s ease",
                                boxShadow: i === activePanel ? "0 0 8px var(--accent-red)" : "none",
                            }}
                        />
                    ))}
                </div>

                {/* Section label */}
                <div
                    style={{
                        position: "absolute",
                        top: "80px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        zIndex: 20,
                        textAlign: "center",
                    }}
                >
                    <span
                        style={{
                            fontFamily: "var(--font-bebas)",
                            fontSize: "11px",
                            letterSpacing: "0.3em",
                            color: "var(--accent-red)",
                            textTransform: "uppercase",
                        }}
                    >
                        Panel {activePanel + 1} / {PANELS.length} · {PANELS[activePanel].label}
                    </span>
                </div>

                {/* Panel content */}
                <div className="relative w-full h-full">
                    {children.map((child, i) => (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                inset: 0,
                                opacity: i === activePanel ? 1 : 0,
                                transform: i === activePanel
                                    ? "translateY(0)"
                                    : i < activePanel
                                        ? "translateY(-30px)"
                                        : "translateY(30px)",
                                transition: "opacity 0.6s ease, transform 0.6s ease",
                                pointerEvents: i === activePanel ? "all" : "none",
                            }}
                        >
                            {child}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
