"use client";

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

interface Props {
    activityData: Array<{ activity: string; "Heart Disease": number; "No Heart Disease": number; hdPercent: string }>;
}

export default function StoryPanelActivity({ activityData }: Props) {
    const active = activityData.find((d) => d.activity === "Active");
    const inactive = activityData.find((d) => d.activity === "Not Active");

    return (
        <div className="h-full w-full flex items-center justify-center pt-16" style={{ background: "var(--bg-deep)" }}>
            <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 flex flex-col justify-center py-8">
                    <span style={{ fontFamily: "var(--font-bebas)", color: "var(--accent-teal)", fontSize: "12px", letterSpacing: "0.3em" }}>
                        Dashboard 01 · Physical Activity
                    </span>
                    <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.1, color: "var(--text-primary)", margin: "16px 0" }}>
                        Move More, <br />
                        <em style={{ color: "var(--accent-teal)" }}>Risk Less</em>
                    </h2>
                    <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.8 }}>
                        A single lifestyle variable — physical activity — shows one of the strongest
                        protective effects in the entire dataset against cardiovascular disease.
                    </p>

                    <div className="flex gap-4 mt-6">
                        <div className="glass-card-teal flex-1 p-4" data-cursor="card">
                            <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "var(--accent-teal)" }}>
                                {active?.hdPercent ?? "—"}%
                            </div>
                            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                                🏃 Physically Active HD rate
                            </div>
                        </div>
                        <div className="glass-card-red flex-1 p-4" data-cursor="card">
                            <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "var(--accent-red)" }}>
                                {inactive?.hdPercent ?? "—"}%
                            </div>
                            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                                🛋️ Sedentary HD rate
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 flex flex-col gap-4 px-4 py-8 w-full max-w-2xl" data-cursor="chart">
                    <div className="glass-card p-4" style={{ height: "300px" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "8px" }}>
                            PHYSICAL ACTIVITY vs HEART DISEASE
                        </p>
                        <ResponsiveContainer width="100%" height="88%">
                            <BarChart data={activityData} margin={{ left: -8, right: 8 }}>
                                <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                <XAxis dataKey="activity" tick={{ fill: "var(--text-muted)", fontSize: 11, fontFamily: "var(--font-dm-mono)" }} />
                                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} />
                                <Tooltip
                                    contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(46,196,182,0.3)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }}
                                    formatter={(v: unknown) => [typeof v === "number" ? v.toLocaleString() : String(v)]}
                                />
                                <Legend wrapperStyle={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)" }} />
                                <Bar dataKey="Heart Disease" fill="#E63946" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="No Heart Disease" fill="#2EC4B6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
