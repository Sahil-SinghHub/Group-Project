"use client";

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell,
} from "recharts";

interface Props {
    smokingData: Array<{ group: string; "Heart Disease": number; "HD %": number; total: number }>;
}

const GROUP_COLORS: Record<string, string> = {
    "Smoker & Drinker": "#E63946",
    "Smoker Only": "#F4A261",
    "Drinker Only": "#7B61FF",
    "Neither": "#2EC4B6",
};

export default function StoryPanelSmoking({ smokingData }: Props) {
    const smokerDrinker = smokingData.find((d) => d.group === "Smoker & Drinker");
    const neither = smokingData.find((d) => d.group === "Neither");

    return (
        <div className="h-full w-full flex items-center justify-center pt-16" style={{ background: "var(--bg-deep)" }}>
            <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                {/* Left */}
                <div className="flex-1 flex flex-col justify-center py-8">
                    <span style={{ fontFamily: "var(--font-bebas)", color: "var(--accent-amber)", fontSize: "12px", letterSpacing: "0.3em" }}>
                        Dashboard 03 · Lifestyle Risk
                    </span>
                    <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.1, color: "var(--text-primary)", margin: "16px 0" }}>
                        Smoke, <br />
                        <em style={{ color: "var(--accent-amber)" }}>Drink, Risk</em>
                    </h2>
                    <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.8 }}>
                        Smoking and alcohol don't just correlate — they compound. The data shows
                        a multiplicative effect when both habits are present simultaneously.
                    </p>

                    {/* Stats */}
                    <div className="flex gap-3 mt-6">
                        <div className="glass-card-red flex-1 p-4" data-cursor="card">
                            <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "var(--accent-red)" }}>
                                {smokerDrinker?.["HD %"] ?? "—"}%
                            </div>
                            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                                HD rate — smoker + drinker
                            </div>
                        </div>
                        <div className="glass-card-teal flex-1 p-4" data-cursor="card">
                            <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "var(--accent-teal)" }}>
                                {neither?.["HD %"] ?? "—"}%
                            </div>
                            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                                HD rate — neither habit
                            </div>
                        </div>
                    </div>

                    {/* Risk meter */}
                    <div className="mt-5" style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", letterSpacing: "0.1em" }}>
                        <div className="flex justify-between mb-1">
                            <span>COMPOUND RISK INDICATOR</span>
                            <span style={{ color: "var(--accent-red)" }}>HIGH</span>
                        </div>
                        <div style={{ height: "6px", background: "rgba(255,255,255,0.06)", borderRadius: "3px", overflow: "hidden" }}>
                            <div
                                style={{
                                    height: "100%",
                                    width: smokerDrinker ? `${Math.min(100, smokerDrinker["HD %"] * 3)}%` : "75%",
                                    background: "linear-gradient(90deg, var(--accent-amber), var(--accent-red))",
                                    borderRadius: "3px",
                                    boxShadow: "0 0 8px var(--accent-red)",
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Right */}
                <div className="flex-1 flex flex-col gap-4 px-4 py-8 w-full max-w-2xl" data-cursor="chart">
                    <div className="glass-card p-4" style={{ height: "340px" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "8px" }}>
                            SMOKING & ALCOHOL IMPACT ON HD %
                        </p>
                        <ResponsiveContainer width="100%" height="90%">
                            <BarChart data={smokingData} margin={{ left: -8, right: 8 }}>
                                <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                <XAxis dataKey="group" tick={{ fill: "var(--text-muted)", fontSize: 8, fontFamily: "var(--font-dm-mono)" }} />
                                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} unit="%" />
                                <Tooltip
                                    contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(244,162,97,0.3)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }}
                                    formatter={(v: unknown) => [`${v}%`, "HD Rate"]}
                                />
                                <Bar dataKey="HD %" radius={[4, 4, 0, 0]}>
                                    {smokingData.map((entry) => (
                                        <Cell key={entry.group} fill={GROUP_COLORS[entry.group] || "#E63946"} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
