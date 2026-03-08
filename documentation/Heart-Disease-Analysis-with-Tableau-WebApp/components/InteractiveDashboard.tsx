"use client";

import { useState, useMemo } from "react";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis, CartesianAxis,
} from "recharts";
import { HeartRecord } from "@/lib/loadData";
import {
    FilterState, applyFilters, getKPIStats, getGenderHDData, getAgeCategoryHDData,
    getSmokingAlcoholHDData, getRaceHDData, getHDPieData, getBMIScatterData, AGE_CATEGORIES,
} from "@/lib/dataUtils";

const DEFAULT_FILTERS: FilterState = {
    sex: [], ageCategories: [], smoking: null, alcohol: null,
    diabetic: [], physicalActivity: null, bmiCategory: [],
};

interface Props { data: HeartRecord[] }

function StatCard({ label, value, suffix = "", color }: { label: string; value: string; suffix?: string; color: string }) {
    return (
        <div className="glass-card p-5 flex-1" data-cursor="card" style={{ borderTop: `2px solid ${color}`, minWidth: 0 }}>
            <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "2.2rem", fontWeight: 700, color, lineHeight: 1 }}>
                {value}{suffix}
            </div>
            <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", marginTop: "6px", letterSpacing: "0.08em" }}>
                {label}
            </div>
        </div>
    );
}

export default function InteractiveDashboard({ data }: Props) {
    const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

    const filtered = useMemo(() => applyFilters(data, filters), [data, filters]);
    const kpi = useMemo(() => getKPIStats(filtered), [filtered]);
    const genderData = useMemo(() => getGenderHDData(filtered), [filtered]);
    const ageData = useMemo(() => getAgeCategoryHDData(filtered), [filtered]);
    const smokeData = useMemo(() => getSmokingAlcoholHDData(filtered), [filtered]);
    const raceData = useMemo(() => getRaceHDData(filtered), [filtered]);
    const pieData = useMemo(() => getHDPieData(filtered), [filtered]);
    const scatterData = useMemo(() => getBMIScatterData(filtered), [filtered]);

    const toggle = (key: keyof FilterState, val: string) => {
        setFilters((f) => {
            const arr = f[key] as string[];
            return { ...f, [key]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val] };
        });
    };

    const setBool = (key: "smoking" | "alcohol" | "physicalActivity", val: string | null) => {
        setFilters((f) => ({ ...f, [key]: f[key] === val ? null : val }));
    };

    const reset = () => setFilters(DEFAULT_FILTERS);

    return (
        <section
            id="dashboard"
            style={{ background: "var(--bg-deep)", paddingTop: "80px", paddingBottom: "80px", minHeight: "100vh" }}
        >
            <div className="w-full max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-10">
                    <span style={{ fontFamily: "var(--font-bebas)", color: "var(--accent-red)", letterSpacing: "0.3em", fontSize: "12px" }}>
                        INTERACTIVE EXPLORATION
                    </span>
                    <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, color: "var(--text-primary)", marginTop: "8px" }}>
                        Explore the Data <em style={{ color: "var(--accent-teal)" }}>Yourself</em>
                    </h2>
                    <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "13px", color: "var(--text-muted)", marginTop: "8px" }}>
                        Filter by demographic and lifestyle factors. All charts update in real time.
                    </p>
                </div>

                <div className="flex gap-6 flex-col lg:flex-row">
                    {/* Sidebar */}
                    <aside className="glass-card p-6 w-full lg:w-72 flex-shrink-0" style={{ height: "fit-content" }}>
                        <div style={{ fontFamily: "var(--font-bebas)", fontSize: "13px", letterSpacing: "0.2em", color: "var(--text-muted)", marginBottom: "20px" }}>
                            FILTERS
                        </div>

                        {/* Sex */}
                        <div className="mb-5">
                            <label style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", letterSpacing: "0.1em", display: "block", marginBottom: "8px" }}>
                                SEX
                            </label>
                            <div className="flex gap-2">
                                {["Male", "Female"].map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => toggle("sex", s)}
                                        data-cursor="card"
                                        style={{
                                            fontFamily: "var(--font-dm-mono)", fontSize: "11px", padding: "6px 14px",
                                            borderRadius: "99px", border: `1px solid ${filters.sex.includes(s) ? "var(--accent-red)" : "rgba(255,255,255,0.08)"}`,
                                            background: filters.sex.includes(s) ? "rgba(230,57,70,0.15)" : "transparent",
                                            color: filters.sex.includes(s) ? "var(--accent-red)" : "var(--text-muted)",
                                            transition: "all 0.2s ease",
                                        }}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Smoker toggle */}
                        <div className="mb-4 flex items-center justify-between">
                            <label style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)" }}>Smoker</label>
                            <div className="flex gap-1">
                                {["Yes", "No"].map((v) => (
                                    <button key={v} onClick={() => setBool("smoking", v)} data-cursor="card"
                                        style={{
                                            fontFamily: "var(--font-dm-mono)", fontSize: "10px", padding: "4px 10px", borderRadius: "6px",
                                            border: `1px solid ${filters.smoking === v ? "var(--accent-red)" : "rgba(255,255,255,0.08)"}`,
                                            background: filters.smoking === v ? "rgba(230,57,70,0.15)" : "transparent",
                                            color: filters.smoking === v ? "var(--accent-red)" : "var(--text-muted)",
                                        }}>
                                        {v}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Alcohol toggle */}
                        <div className="mb-4 flex items-center justify-between">
                            <label style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)" }}>Alcohol Drinker</label>
                            <div className="flex gap-1">
                                {["Yes", "No"].map((v) => (
                                    <button key={v} onClick={() => setBool("alcohol", v)} data-cursor="card"
                                        style={{
                                            fontFamily: "var(--font-dm-mono)", fontSize: "10px", padding: "4px 10px", borderRadius: "6px",
                                            border: `1px solid ${filters.alcohol === v ? "var(--accent-amber)" : "rgba(255,255,255,0.08)"}`,
                                            background: filters.alcohol === v ? "rgba(244,162,97,0.15)" : "transparent",
                                            color: filters.alcohol === v ? "var(--accent-amber)" : "var(--text-muted)",
                                        }}>
                                        {v}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Physical Activity */}
                        <div className="mb-4 flex items-center justify-between">
                            <label style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)" }}>Physically Active</label>
                            <div className="flex gap-1">
                                {["Yes", "No"].map((v) => (
                                    <button key={v} onClick={() => setBool("physicalActivity", v)} data-cursor="card"
                                        style={{
                                            fontFamily: "var(--font-dm-mono)", fontSize: "10px", padding: "4px 10px", borderRadius: "6px",
                                            border: `1px solid ${filters.physicalActivity === v ? "var(--accent-teal)" : "rgba(255,255,255,0.08)"}`,
                                            background: filters.physicalActivity === v ? "rgba(46,196,182,0.15)" : "transparent",
                                            color: filters.physicalActivity === v ? "var(--accent-teal)" : "var(--text-muted)",
                                        }}>
                                        {v}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Diabetic */}
                        <div className="mb-5">
                            <label style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", letterSpacing: "0.1em", display: "block", marginBottom: "8px" }}>
                                DIABETIC STATUS
                            </label>
                            {["Yes", "No", "No, borderline diabetes"].map((d) => (
                                <label key={d} className="flex items-center gap-2 mb-2 cursor-none" data-cursor="card">
                                    <input
                                        type="checkbox"
                                        checked={filters.diabetic.includes(d)}
                                        onChange={() => toggle("diabetic", d)}
                                        style={{ accentColor: "var(--accent-violet)", width: "13px", height: "13px" }}
                                    />
                                    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)" }}>
                                        {d.length > 22 ? d.substring(0, 20) + "…" : d}
                                    </span>
                                </label>
                            ))}
                        </div>

                        {/* BMI Category */}
                        <div className="mb-6">
                            <label style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", letterSpacing: "0.1em", display: "block", marginBottom: "8px" }}>
                                BMI CATEGORY
                            </label>
                            {["Underweight", "Normal", "Overweight", "Obese"].map((b) => (
                                <label key={b} className="flex items-center gap-2 mb-2 cursor-none" data-cursor="card">
                                    <input
                                        type="checkbox"
                                        checked={filters.bmiCategory.includes(b)}
                                        onChange={() => toggle("bmiCategory", b)}
                                        style={{ accentColor: "var(--accent-amber)", width: "13px", height: "13px" }}
                                    />
                                    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)" }}>{b}</span>
                                </label>
                            ))}
                        </div>

                        {/* Reset */}
                        <button
                            onClick={reset}
                            data-cursor="card"
                            className="w-full py-2.5 rounded-full magnetic-btn"
                            style={{
                                fontFamily: "var(--font-dm-mono)", fontSize: "11px", letterSpacing: "0.1em",
                                border: "1px solid rgba(230,57,70,0.3)", color: "var(--accent-red)",
                                background: "rgba(230,57,70,0.05)", transition: "all 0.3s",
                            }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(230,57,70,0.15)"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(230,57,70,0.05)"; }}
                        >
                            ↺ Reset Filters
                        </button>
                    </aside>

                    {/* Main content */}
                    <div className="flex-1 flex flex-col gap-6">
                        {/* KPI row */}
                        <div className="flex gap-4 flex-wrap">
                            <StatCard label="Total Filtered Records" value={kpi.total.toLocaleString()} color="var(--accent-red)" />
                            <StatCard label="Heart Disease Prevalence" value={kpi.hdPercent} suffix="%" color="var(--accent-red)" />
                            <StatCard label="Average BMI" value={kpi.avgBMI} color="var(--accent-amber)" />
                            <StatCard label="Physically Active" value={kpi.activePercent} suffix="%" color="var(--accent-teal)" />
                        </div>

                        {/* Chart grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* HD Pie */}
                            <div className="glass-card p-4" style={{ height: "240px" }} data-cursor="chart">
                                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "6px" }}>HD DISTRIBUTION</p>
                                <ResponsiveContainer width="100%" height="87%">
                                    <PieChart>
                                        <Pie data={pieData} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={75} innerRadius={38}>
                                            <Cell fill="#E63946" />
                                            <Cell fill="#2EC4B6" />
                                        </Pie>
                                        <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }} />
                                        <Legend iconType="circle" wrapperStyle={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)" }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Gender bar */}
                            <div className="glass-card p-4" style={{ height: "240px" }} data-cursor="chart">
                                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "6px" }}>GENDER × HEART DISEASE</p>
                                <ResponsiveContainer width="100%" height="87%">
                                    <BarChart data={genderData} margin={{ left: -12 }}>
                                        <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                        <XAxis dataKey="sex" tick={{ fill: "var(--text-muted)", fontSize: 11, fontFamily: "var(--font-dm-mono)" }} />
                                        <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} />
                                        <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }} />
                                        <Legend wrapperStyle={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)" }} />
                                        <Bar dataKey="Heart Disease" fill="#E63946" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="No Heart Disease" fill="#2EC4B6" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Age bar */}
                            <div className="glass-card p-4 md:col-span-2" style={{ height: "240px" }} data-cursor="chart">
                                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "6px" }}>AGE CATEGORY × HD %</p>
                                <ResponsiveContainer width="100%" height="87%">
                                    <BarChart data={ageData} margin={{ left: -16 }}>
                                        <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                        <XAxis dataKey="age" tick={{ fill: "var(--text-muted)", fontSize: 8, fontFamily: "var(--font-dm-mono)" }} />
                                        <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} unit="%" />
                                        <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(244,162,97,0.3)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }}
                                            formatter={(v: unknown) => [`${v}%`, "HD %"]} />
                                        <Bar dataKey="HD %" fill="#F4A261" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Smoking bar */}
                            <div className="glass-card p-4" style={{ height: "240px" }} data-cursor="chart">
                                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "6px" }}>SMOKING & ALCOHOL IMPACT</p>
                                <ResponsiveContainer width="100%" height="87%">
                                    <BarChart data={smokeData} margin={{ left: -16 }}>
                                        <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                        <XAxis dataKey="group" tick={{ fill: "var(--text-muted)", fontSize: 7, fontFamily: "var(--font-dm-mono)" }} />
                                        <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} unit="%" />
                                        <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(244,162,97,0.3)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }}
                                            formatter={(v: unknown) => [`${v}%`, "HD %"]} />
                                        <Bar dataKey="HD %" fill="#E63946" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Race bar */}
                            <div className="glass-card p-4" style={{ height: "240px" }} data-cursor="chart">
                                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.2em", marginBottom: "6px" }}>RACE × HEART DISEASE</p>
                                <ResponsiveContainer width="100%" height="87%">
                                    <BarChart data={raceData.slice(0, 6)} layout="vertical" margin={{ left: 0, right: 8 }}>
                                        <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" />
                                        <XAxis type="number" tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-dm-mono)" }} />
                                        <YAxis type="category" dataKey="race" width={100} tick={{ fill: "var(--text-muted)", fontSize: 8, fontFamily: "var(--font-dm-mono)" }} />
                                        <Tooltip contentStyle={{ background: "var(--bg-surface)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontFamily: "var(--font-dm-mono)", fontSize: "11px" }} />
                                        <Bar dataKey="Heart Disease" fill="#7B61FF" radius={[0, 4, 4, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
