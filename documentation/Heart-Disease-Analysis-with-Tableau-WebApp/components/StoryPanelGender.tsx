"use client";

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell,
} from "recharts";

interface Props {
    genderData: Array<{ sex: string; "Heart Disease": number; "No Heart Disease": number; hdPercent: string }>;
    raceData: Array<{ race: string; "Heart Disease": number; hdPercent: string }>;
}

const COLORS = { Male: "#E63946", Female: "#2EC4B6" };
const RACE_COLORS = ["#E63946", "#F4A261", "#2EC4B6", "#7B61FF", "#F1F5F9", "#64748B"];

export default function StoryPanelGender({ genderData, raceData }: Props) {
    const pieData = genderData.map((d) => ({
        name: d.sex,
        value: d["Heart Disease"],
        percent: d.hdPercent,
    }));

    return (
        <div
            className="h-full w-full flex items-center justify-center pt-16"
            style={{ background: "var(--bg-deep)" }}
        >
            <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                {/* Left: Copy */}
                <div className="flex-1 flex flex-col justify-center py-8">
                    <span
                        style={{
                            fontFamily: "var(--font-bebas)",
                            color: "var(--accent-red)",
                            fontSize: "12px",
                            letterSpacing: "0.3em",
                        }}
                    >
                        Dashboard 01 · Gender & Race
                    </span>
                    <h2
                        style={{
                            fontFamily: "var(--font-cormorant)",
                            fontSize: "clamp(2rem, 5vw, 3.5rem)",
                            fontWeight: 700,
                            lineHeight: 1.1,
                            color: "var(--text-primary)",
                            margin: "16px 0",
                        }}
                    >
                        Who Is Most <br />
                        <em style={{ color: "var(--accent-red)" }}>at Risk?</em>
                    </h2>
                    <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.8 }}>
                        Men show a statistically higher prevalence of heart disease. But the data reveals
                        race plays an equally critical role in cardiovascular vulnerability.
                    </p>

                    {/* Stat callouts */}
                    <div className="flex gap-4 mt-6">
                        {genderData.map((d) => (
                            <div
                                key={d.sex}
                                className="glass-card-red flex-1 p-4"
                                data-cursor="card"
                            >
                                <div
                                    style={{
                                        fontFamily: "var(--font-cormorant)",
                                        fontSize: "2rem",
                                        fontWeight: 700,
                                        color: d.sex === "Male" ? "var(--accent-red)" : "var(--accent-teal)",
                                    }}
                                >
                                    {d.hdPercent}%
                                </div>
                                <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                                    {d.sex} heart disease rate
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Charts */}
                <div className="flex-1 flex flex-col gap-4 px-4 py-8 w-full max-w-2xl" data-cursor="chart">
                    {/* Gender pie */}
                    <div className="glass-card p-4" style={{ height: "200px" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "8px" }}>
                            HEART DISEASE BY GENDER
                        </p>
                        <ResponsiveContainer width="100%" height="85%">
                            <PieChart>
                                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} innerRadius={35}>
                                    {pieData.map((entry, i) => (
                                        <Cell key={entry.name} fill={i === 0 ? "#E63946" : "#2EC4B6"} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }}
                                    formatter={(v: unknown) => [v?.toLocaleString(), "Cases"]}
                                />
                                <Legend iconType="circle" wrapperStyle={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)" }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Race bar */}
                    <div className="glass-card p-4" style={{ height: "240px" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "8px" }}>
                            HD % BY RACE
                        </p>
                        <ResponsiveContainer width="100%" height="85%">
                            <BarChart data={raceData.slice(0, 6)} layout="vertical" margin={{ left: 0, right: 16 }}>
                                <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                <XAxis type="number" tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} />
                                <YAxis type="category" dataKey="race" width={110} tick={{ fill: "var(--text-muted)", fontSize: 9, fontFamily: "var(--font-dm-mono)" }} />
                                <Tooltip
                                    contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }}
                                />
                                <Bar dataKey="Heart Disease" radius={[0, 4, 4, 0]}>
                                    {raceData.slice(0, 6).map((_, i) => (
                                        <Cell key={i} fill={RACE_COLORS[i % RACE_COLORS.length]} />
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
