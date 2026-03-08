"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navItems = [
    { label: "Story", href: "#story" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "About", href: "#about" },
    { label: "Team", href: "#team" },
];

export default function NavBar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
            style={{
                background: scrolled
                    ? "rgba(4,8,15,0.85)"
                    : "rgba(4,8,15,0.4)",
                backdropFilter: "blur(20px)",
                borderBottom: scrolled
                    ? "1px solid rgba(230,57,70,0.15)"
                    : "1px solid rgba(255,255,255,0.03)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group" data-cursor="card">
                    <span className="heart-pulse text-lg" style={{ color: "var(--accent-red)" }}>❤</span>
                    <span
                        className="text-xs tracking-[0.25em] uppercase"
                        style={{ fontFamily: "var(--font-bebas)", color: "var(--text-muted)", letterSpacing: "0.2em", fontSize: "13px" }}
                    >
                        Heart Disease Analysis
                    </span>
                </Link>

                {/* Nav Links */}
                <ul className="flex items-center gap-1">
                    {navItems.map((item) => (
                        <li key={item.label}>
                            <Link
                                href={item.href}
                                data-cursor="card"
                                className="magnetic-btn px-4 py-1.5 text-xs rounded-full transition-all duration-300 hover:text-white"
                                style={{
                                    fontFamily: "var(--font-dm-mono)",
                                    color: "var(--text-muted)",
                                    letterSpacing: "0.08em",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.background = "rgba(230,57,70,0.12)";
                                    (e.currentTarget as HTMLElement).style.color = "var(--accent-red)";
                                    (e.currentTarget as HTMLElement).style.border = "1px solid rgba(230,57,70,0.3)";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.background = "";
                                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                                    (e.currentTarget as HTMLElement).style.border = "";
                                }}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
