"use client";

const SQL_SNIPPET = `-- Smoking vs Heart Disease analysis
SELECT Smoking, HeartDisease, 
       COUNT(*) AS total,
       ROUND(COUNT(*) * 100.0 / 
         SUM(COUNT(*)) OVER 
         (PARTITION BY Smoking), 2
       ) AS percentage
FROM heart_disease
GROUP BY Smoking, HeartDisease
ORDER BY Smoking;

-- Diabetes + Heart Disease cross-tab
SELECT Diabetic, HeartDisease,
       COUNT(*) AS cases
FROM heart_disease
GROUP BY Diabetic, HeartDisease;`;

const ATTRIBUTES = [
    "HeartDisease", "BMI", "Smoking", "AlcoholDrinking",
    "Stroke", "PhysicalHealth", "MentalHealth", "DiffWalking",
    "Sex", "AgeCategory", "Race", "Diabetic",
    "PhysicalActivity", "GenHealth", "SleepTime", "Asthma",
    "KidneyDisease", "SkinCancer",
];

export default function ProjectCards() {
    return (
        <section
            id="about"
            style={{
                background: "var(--bg-deep)",
                paddingTop: "80px",
                paddingBottom: "80px",
                position: "relative",
            }}
        >
            {/* BG accent */}
            <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                background: "radial-gradient(ellipse 80% 40% at 50% 50%, rgba(123,97,255,0.04) 0%, transparent 70%)",
            }} />

            <div className="w-full max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <span style={{ fontFamily: "var(--font-bebas)", color: "var(--accent-violet)", letterSpacing: "0.3em", fontSize: "12px" }}>
                        THE METHOD BEHIND THE DATA
                    </span>
                    <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, color: "var(--text-primary)", marginTop: "8px" }}>
                        How the Analysis <em style={{ color: "var(--accent-violet)" }}>Was Built</em>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {/* Card 1: Dataset */}
                    <div className="neon-card p-6" data-cursor="card">
                        <div style={{ fontFamily: "var(--font-bebas)", fontSize: "13px", letterSpacing: "0.3em", color: "var(--accent-teal)", marginBottom: "12px" }}>
                            📊 THE DATASET
                        </div>
                        <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.6rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "12px" }}>
                            4,501 Patient Records
                        </div>
                        <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "16px" }}>
                            Heart disease health indicators dataset, cleaned and deduplicated from the CDC&apos;s BRFSS 2020 survey.
                        </p>

                        <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "9px", color: "var(--text-muted)", lineHeight: 1.8 }}>
                            {ATTRIBUTES.map((attr, i) => (
                                <span key={attr} style={{
                                    display: "inline-block", marginRight: "6px", padding: "2px 6px",
                                    background: "rgba(255,255,255,0.04)", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)",
                                    marginBottom: "4px", color: i < 5 ? "var(--accent-teal)" : "var(--text-muted)",
                                }}>
                                    {attr}
                                </span>
                            ))}
                        </div>

                        <div className="flex gap-2 mt-4">
                            {["Duplicates Removed", "Types Verified"].map((b) => (
                                <span key={b} style={{
                                    fontFamily: "var(--font-dm-mono)", fontSize: "9px", padding: "3px 8px", borderRadius: "99px",
                                    background: "rgba(46,196,182,0.1)", border: "1px solid rgba(46,196,182,0.2)",
                                    color: "var(--accent-teal)",
                                }}>
                                    ✓ {b}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Card 2: SQL */}
                    <div className="neon-card p-6" data-cursor="card">
                        <div style={{ fontFamily: "var(--font-bebas)", fontSize: "13px", letterSpacing: "0.3em", color: "var(--accent-amber)", marginBottom: "12px" }}>
                            🗄️ THE SQL LAYER
                        </div>
                        <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.6rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "12px" }}>
                            MySQL Analysis
                        </div>
                        <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "12px" }}>
                            Data stored and queried in MySQL. Aggregations for all 10 visualizations via structured SQL queries.
                        </p>
                        <pre style={{
                            fontFamily: "var(--font-dm-mono)",
                            fontSize: "9px",
                            lineHeight: 1.7,
                            padding: "12px",
                            borderRadius: "8px",
                            background: "rgba(4,8,15,0.9)",
                            border: "1px solid rgba(255,255,255,0.06)",
                            overflow: "auto",
                            color: "var(--text-muted)",
                            maxHeight: "200px",
                        }}>
                            {SQL_SNIPPET.split('\n').map((line, i) => {
                                const isKeyword = /^(SELECT|FROM|WHERE|GROUP|ORDER|BY|OVER|PARTITION|ROUND|COUNT|SUM|AS|ON|JOIN|INTO|VALUES|INSERT|UPDATE|DELETE|--)/i.test(line.trim());
                                const isComment = line.trim().startsWith('--');
                                return (
                                    <div key={i} style={{
                                        color: isComment ? "var(--text-muted)" : isKeyword ? "var(--accent-amber)" : "var(--text-primary)",
                                        opacity: isComment ? 0.5 : 1,
                                    }}>
                                        {line || ' '}
                                    </div>
                                );
                            })}
                        </pre>
                    </div>

                    {/* Card 3: Tableau */}
                    <div className="neon-card p-6" data-cursor="card">
                        <div style={{ fontFamily: "var(--font-bebas)", fontSize: "13px", letterSpacing: "0.3em", color: "var(--accent-red)", marginBottom: "12px" }}>
                            📈 TABLEAU
                        </div>
                        <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.6rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "12px" }}>
                            10 Viz · 3 Dashboards
                        </div>
                        <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "16px" }}>
                            Full Tableau workbook with calculated BMI fields, interactive filters, and a guided Story view covering all findings.
                        </p>

                        <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "10px", color: "var(--text-muted)", lineHeight: 2, marginBottom: "16px" }}>
                            <div>📌 Dashboard 1 — Gender, Race, Activity, GenHealth</div>
                            <div>📌 Dashboard 2 — Age, BMI, Diabetic</div>
                            <div>📌 Dashboard 3 — Smoking, Alcohol, Diabetes, Stroke</div>
                            <div>🎬 Story View — Full narrative walkthrough</div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {["Dashboard 1", "Dashboard 2", "Dashboard 3", "Story View", "Calc Fields", "10 Viz"].map((b) => (
                                <span key={b} style={{
                                    fontFamily: "var(--font-dm-mono)", fontSize: "9px", padding: "3px 8px", borderRadius: "99px",
                                    background: "rgba(230,57,70,0.1)", border: "1px solid rgba(230,57,70,0.2)",
                                    color: "var(--accent-red)",
                                }}>
                                    {b}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Pipeline */}
                <div className="glass-card p-8">
                    <p style={{ fontFamily: "var(--font-bebas)", fontSize: "12px", letterSpacing: "0.3em", color: "var(--text-muted)", textAlign: "center", marginBottom: "24px" }}>
                        DATA PIPELINE
                    </p>
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        {[
                            { step: "01", label: "CSV Import", icon: "📁" },
                            { step: "02", label: "Deduplication", icon: "🔍" },
                            { step: "03", label: "MySQL Load", icon: "🗄️" },
                            { step: "04", label: "Tableau Connect", icon: "🔌" },
                            { step: "05", label: "Calc Fields", icon: "📐" },
                            { step: "06", label: "Dashboards", icon: "📊" },
                            { step: "07", label: "Story View", icon: "🎬" },
                        ].map((item, i, arr) => (
                            <div key={item.step} className="flex items-center gap-2">
                                <div className="text-center" data-cursor="card">
                                    <div style={{ fontSize: "1.4rem", marginBottom: "4px" }}>{item.icon}</div>
                                    <div style={{ fontFamily: "var(--font-bebas)", fontSize: "10px", color: "var(--accent-red)", letterSpacing: "0.1em" }}>
                                        {item.step}
                                    </div>
                                    <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: "9px", color: "var(--text-muted)" }}>
                                        {item.label}
                                    </div>
                                </div>
                                {i < arr.length - 1 && (
                                    <div style={{ width: "20px", height: "1px", background: "linear-gradient(90deg, var(--accent-red), var(--accent-violet))", opacity: 0.4, flexShrink: 0 }} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
