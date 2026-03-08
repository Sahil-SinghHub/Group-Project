"use client";

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

interface Props {
    genHealthData: Array<{ health: string; "HD %": number; total: number }>;
}

const GEN_COLORS: Record<string, string> = {
    "Poor": "#E63946",
    "Fair": "#F4A261",
    "Good": "#F1F5F9",
    "Very good": "#2EC4B6",
    "Excellent": "#2EC4B6",
};

export default function StoryPanelGenHealth({ genHealthData }: Props) {
    const poorEntry = genHealthData.find((d) => d.health === "Poor");
    const excellentEntry = genHealthData.find((d) => d.health === "Excellent");

    return (
        <div className="h-full w-full flex items-center justify-center pt-16" style={{ background: "var(--bg-deep)" }}>
            <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 flex flex-col justify-center py-8">
                    <span style={{ fontFamily: "var(--font-bebas)", color: "var(--accent-red)", fontSize: "12px", letterSpacing: "0.3em" }}>
                        Dashboard 01 · General Health
                    </span>
                    <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.1, color: "var(--text-primary)", margin: "16px 0" }}>
                        The General <br />
                        <em style={{ color: "var(--accent-red)" }}>Health Signal</em>
                    </h2>
                    <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.8 }}>
                        People who self-rate their health as "Poor" are dramatically more likely to have
                        heart disease. The data validates what patients already feel.
                    </p>

                    <div className="flex gap-4 mt-6">
                        <div className="glass-card-red flex-1 p-4" data-cursor="card">
                            <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "var(--accent-red)" }}>
                                {poorEntry?.["HD %"] ?? "—"}%
                            </div>
                            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                                HD rate — "Poor" self-health
                            </div>
                        </div>
                        <div className="glass-card-teal flex-1 p-4" data-cursor="card">
                            <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "var(--accent-teal)" }}>
                                {excellentEntry?.["HD %"] ?? "—"}%
                            </div>
                            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                                HD rate — "Excellent" self-health
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 flex flex-col gap-4 px-4 py-8 w-full max-w-2xl" data-cursor="chart">
                    <div className="glass-card p-4" style={{ height: "300px" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "8px" }}>
                            GENERAL HEALTH RATING vs HD % (Poor → Excellent)
                        </p>
                        <ResponsiveContainer width="100%" height="88%">
                            <BarChart data={genHealthData} margin={{ left: -8, right: 8 }}>
                                <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                <XAxis dataKey="health" tick={{ fill: "var(--text-muted)", fontSize: 9, fontFamily: "var(--font-dm-mono)" }} />
                                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} unit="%" />
                                <Tooltip
                                    contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(230,57,70,0.3)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }}
                                    formatter={(v: unknown) => [`${v}%`, "HD Rate"]}
                                />
                                <Bar dataKey="HD %" radius={[4, 4, 0, 0]}>
                                    {genHealthData.map((entry) => (
                                        <Cell key={entry.health} fill={GEN_COLORS[entry.health] || "#64748B"} />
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
