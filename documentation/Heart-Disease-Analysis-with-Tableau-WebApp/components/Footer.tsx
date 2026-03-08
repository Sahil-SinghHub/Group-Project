"use client";

import Link from "next/link";

const TEAM = [
    { name: "Sahil", role: "202401100200264" },
    { name: "Arjun Agrawal", role: "202401100700042" },
    { name: "Sanyam", role: "202401100200275" },
    { name: "Pawan Kumar Mishra", role: "202401100200225" },
];

export default function Footer() {
    return (
        <footer
            id="team"
            style={{
                position: "relative",
                overflow: "hidden",
                paddingTop: "80px",
                paddingBottom: "60px",
                background: "linear-gradient(180deg, var(--bg-surface) 0%, rgba(10,4,8,1) 100%)",
            }}
        >
            {/* Grid lines */}
            <div
                style={{
                    position: "absolute", inset: 0, pointerEvents: "none",
                    backgroundImage: "linear-gradient(rgba(230,57,70,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.03) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Red gradient glow */}
            <div
                style={{
                    position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
                    width: "80%", height: "300px", pointerEvents: "none",
                    background: "radial-gradient(ellipse at bottom center, rgba(230,57,70,0.15) 0%, transparent 70%)",
                }}
            />

            <div className="w-full max-w-5xl mx-auto px-6 relative z-10 flex flex-col items-center">
                {/* Quote */}
                <div className="text-center mb-16">
                    <div
                        style={{
                            fontFamily: "var(--font-cormorant)",
                            fontSize: "clamp(1.6rem, 4vw, 2.8rem)",
                            fontWeight: 300,
                            fontStyle: "italic",
                            color: "var(--text-primary)",
                            lineHeight: 1.4,
                            maxWidth: "700px",
                            margin: "0 auto",
                        }}
                    >
                        &ldquo;The data doesn&apos;t lie.{" "}
                        <span style={{ color: "var(--accent-red)", fontWeight: 600 }}>
                            Prevention begins with understanding.
                        </span>&rdquo;
                    </div>
                </div>

                {/* Heartbeat */}
                <div className="text-center mb-12">
                    <span
                        className="heart-pulse"
                        style={{ fontSize: "2.5rem", display: "inline-block" }}
                    >
                        ❤
                    </span>
                </div>

                {/* EKG separator */}
                <div style={{ position: "relative", height: "40px", marginBottom: "48px", opacity: 0.4 }}>
                    <svg viewBox="0 0 800 40" fill="none" style={{ width: "100%", height: "100%" }}>
                        <path
                            d="M0,20 L100,20 L115,20 L120,8 L128,32 L132,4 L136,28 L140,20 L155,20 L200,20 L240,20 L255,20 L260,8 L268,32 L272,4 L276,28 L280,20 L295,20 L400,20 L520,20 L535,8 L543,32 L547,4 L551,28 L555,20 L600,20 L700,20 L720,8 L728,32 L732,4 L736,28 L740,20 L800,20"
                            stroke="var(--accent-red)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>

                {/* Team */}
                <div className="text-center mb-10">
                    <div
                        style={{
                            fontFamily: "var(--font-bebas)",
                            fontSize: "11px",
                            letterSpacing: "0.4em",
                            color: "var(--text-muted)",
                            marginBottom: "16px",
                            textTransform: "uppercase",
                        }}
                    >
                        Research Team
                    </div>
                    <div
                        style={{
                            fontFamily: "var(--font-cormorant)",
                            fontSize: "clamp(1rem, 3vw, 1.5rem)",
                            fontWeight: 400,
                            color: "var(--text-primary)",
                            lineHeight: 1.6,
                            display: "flex",
                            justifyContent: "center",
                            flexWrap: "wrap",
                            gap: "0 24px",
                        }}
                    >
                        {TEAM.map((member, i) => (
                            <span key={member.name}>
                                <span style={{ color: "var(--text-primary)" }}>{member.name}</span>
                                {member.role && (
                                    <span style={{ color: "var(--accent-red)", fontSize: "0.8em", marginLeft: "6px" }}>
                                        ({member.role})
                                    </span>
                                )}
                                {i < TEAM.length - 1 && (
                                    <span style={{ color: "var(--text-muted)", marginLeft: "24px", opacity: 0.4 }}>·</span>
                                )}
                            </span>
                        ))}
                    </div>
                    <div
                        style={{
                            fontFamily: "var(--font-dm-mono)",
                            fontSize: "11px",
                            color: "var(--text-muted)",
                            marginTop: "8px",
                            letterSpacing: "0.06em",
                        }}
                    >
                        Smartbridge Project — Heart Disease Analysis Using Tableau · 2024
                    </div>
                </div>

                {/* Links */}
                <div
                    className="flex justify-center gap-6 flex-wrap"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "24px" }}
                >
                    {[
                        { label: "Dataset", href: "#" },
                        { label: "GitHub", href: "#" },
                        { label: "Tableau Public", href: "#" },
                        { label: "Project PDF", href: "#" },
                    ].map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            data-cursor="card"
                            style={{
                                fontFamily: "var(--font-dm-mono)",
                                fontSize: "10px",
                                color: "var(--text-muted)",
                                textDecoration: "none",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                transition: "color 0.2s",
                            }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--accent-red)"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div
                    className="text-center mt-8"
                    style={{ fontFamily: "var(--font-dm-mono)", fontSize: "9px", color: "var(--text-muted)", opacity: 0.4, letterSpacing: "0.05em" }}
                >
                    Built with Next.js · GSAP · Recharts · PapaParse · Tailwind CSS
                </div>
            </div>
        </footer>
    );
}
