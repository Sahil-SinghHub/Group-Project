"use client";

import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis, Cell,
} from "recharts";
import { useEffect, useRef, useState } from "react";

interface Props {
    ageData: Array<{ age: string; "HD %": number; total: number }>;
}

function CountUp({ target, suffix = "%" }: { target: number; suffix?: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const observer = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) {
                let start = 0;
                const step = target / 60;
                const timer = setInterval(() => {
                    start += step;
                    setCount(Math.min(parseFloat(start.toFixed(1)), target));
                    if (start >= target) clearInterval(timer);
                }, 24);
                observer.disconnect();
            }
        });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [target]);
    return <div ref={ref}>{count}{suffix}</div>;
}

export default function StoryPanelAge({ ageData }: Props) {
    // Compute stats
    const elderly = ageData.filter((d) => ["60-64", "65-69", "70-74", "75-79", "80 or older"].includes(d.age));
    const avgElderlyHD = elderly.length ? elderly.reduce((s, d) => s + d["HD %"], 0) / elderly.length : 0;
    const young = ageData.filter((d) => ["18-24", "25-29", "30-34", "35-39"].includes(d.age));
    const avgYoungHD = young.length ? young.reduce((s, d) => s + d["HD %"], 0) / young.length : 0;

    return (
        <div className="h-full w-full flex items-center justify-center pt-16" style={{ background: "var(--bg-deep)" }}>
            <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                {/* Left */}
                <div className="flex-1 flex flex-col justify-center py-8">
                    <span style={{ fontFamily: "var(--font-bebas)", color: "var(--accent-amber)", fontSize: "12px", letterSpacing: "0.3em" }}>
                        Dashboard 02 · Age & BMI
                    </span>
                    <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.1, color: "var(--text-primary)", margin: "16px 0" }}>
                        The Age <br />
                        <em style={{ color: "var(--accent-amber)" }}>Factor</em>
                    </h2>
                    <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.8 }}>
                        Risk accelerates sharply after 50. When combined with rising BMI and diabetes,
                        age becomes the most dangerous variable in the dataset.
                    </p>

                    <div className="flex gap-4 mt-6">
                        <div className="glass-card-amber flex-1 p-4" data-cursor="card">
                            <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "var(--accent-amber)" }}>
                                <CountUp target={parseFloat(avgElderlyHD.toFixed(1))} />
                            </div>
                            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                                avg HD rate — 60+ age group
                            </div>
                        </div>
                        <div className="glass-card flex-1 p-4" data-cursor="card">
                            <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "var(--accent-teal)" }}>
                                <CountUp target={parseFloat(avgYoungHD.toFixed(1))} />
                            </div>
                            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                                avg HD rate — under 40
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Charts */}
                <div className="flex-1 flex flex-col gap-4 px-4 py-8 w-full max-w-2xl" data-cursor="chart">
                    <div className="glass-card p-4" style={{ height: "260px" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "8px" }}>
                            HEART DISEASE % BY AGE CATEGORY
                        </p>
                        <ResponsiveContainer width="100%" height="88%">
                            <AreaChart data={ageData} margin={{ left: -16, right: 8 }}>
                                <defs>
                                    <linearGradient id="ageGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#F4A261" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#F4A261" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                <XAxis dataKey="age" tick={{ fill: "var(--text-muted)", fontSize: 8, fontFamily: "var(--font-dm-mono)" }} />
                                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} unit="%" />
                                <Tooltip
                                    contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(244,162,97,0.3)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }}
                                    formatter={(v: unknown) => [`${v}%`, "HD Rate"]}
                                />
                                <Area type="monotone" dataKey="HD %" stroke="#F4A261" strokeWidth={2} fill="url(#ageGrad)" dot={{ fill: "#F4A261", r: 3 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
