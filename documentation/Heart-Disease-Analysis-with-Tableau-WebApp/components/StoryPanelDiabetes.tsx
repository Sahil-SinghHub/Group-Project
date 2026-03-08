"use client";

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell,
} from "recharts";

interface Props {
    diabeticData: Array<{ diabetic: string; "Heart Disease %": number; "Stroke %": number; total: number }>;
}

export default function StoryPanelDiabetes({ diabeticData }: Props) {
    const diabeticEntry = diabeticData.find((d) => d.diabetic === "Diabetic");
    const nonDiabeticEntry = diabeticData.find((d) => d.diabetic === "Not Diabetic");
    const ratio = diabeticEntry && nonDiabeticEntry && nonDiabeticEntry["Heart Disease %"] > 0
        ? (diabeticEntry["Heart Disease %"] / nonDiabeticEntry["Heart Disease %"]).toFixed(1)
        : "—";

    return (
        <div className="h-full w-full flex items-center justify-center pt-16" style={{ background: "var(--bg-deep)" }}>
            <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                {/* Left */}
                <div className="flex-1 flex flex-col justify-center py-8">
                    <span style={{ fontFamily: "var(--font-bebas)", color: "var(--accent-violet)", fontSize: "12px", letterSpacing: "0.3em" }}>
                        Dashboard 03 · Diabetes & Stroke
                    </span>
                    <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.1, color: "var(--text-primary)", margin: "16px 0" }}>
                        Diabetes: <br />
                        <em style={{ color: "var(--accent-violet)" }}>The Hidden Amplifier</em>
                    </h2>
                    <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.8 }}>
                        Diabetic patients are significantly more likely to also have heart disease.
                        The data also reveals a strong diabetes-stroke correlation.
                    </p>

                    {/* Glitch stat */}
                    <div
                        className="glass-card-violet mt-6 p-5"
                        data-cursor="card"
                        style={{ borderLeft: "3px solid var(--accent-violet)" }}
                    >
                        <div
                            className="glitch-text"
                            data-text={`${ratio}×`}
                            style={{
                                fontFamily: "var(--font-cormorant)",
                                fontSize: "3rem",
                                fontWeight: 700,
                                color: "var(--accent-violet)",
                            }}
                        >
                            {ratio}×
                        </div>
                        <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)", marginTop: "6px" }}>
                            more likely to have heart disease if diabetic
                        </div>
                    </div>

                    {/* Insight card */}
                    <div className="glass-card-violet mt-4 p-4" data-cursor="card">
                        <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--accent-violet)", marginBottom: "4px", letterSpacing: "0.1em" }}>
                            💉 KEY INSIGHT
                        </div>
                        <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", color: "var(--text-muted)", lineHeight: 1.7 }}>
                            Diabetes significantly increases both stroke and heart disease risk —
                            making it one of the most critical comorbidities in the dataset.
                        </div>
                    </div>
                </div>

                {/* Right */}
                <div className="flex-1 flex flex-col gap-4 px-4 py-8 w-full max-w-2xl" data-cursor="chart">
                    <div className="glass-card p-4" style={{ height: "340px" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "8px" }}>
                            DIABETES STATUS: HD % vs STROKE %
                        </p>
                        <ResponsiveContainer width="100%" height="90%">
                            <BarChart data={diabeticData} margin={{ left: -8, right: 8 }}>
                                <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                <XAxis dataKey="diabetic" tick={{ fill: "var(--text-muted)", fontSize: 9, fontFamily: "var(--font-dm-mono)" }} />
                                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} unit="%" />
                                <Tooltip
                                    contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(123,97,255,0.3)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }}
                                    formatter={(v: unknown) => [`${v}%`]}
                                />
                                <Legend wrapperStyle={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)" }} />
                                <Bar dataKey="Heart Disease %" fill="#7B61FF" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Stroke %" fill="#E63946" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
