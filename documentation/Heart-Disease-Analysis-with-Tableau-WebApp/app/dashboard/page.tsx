import { Metadata } from "next";
import { loadHeartData } from "@/lib/loadData";
import InteractiveDashboard from "@/components/InteractiveDashboard";
import NavBar from "@/components/NavBar";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Interactive Dashboard — Heart Disease Analysis",
    description: "Explore 4,500 patient records with dynamic filters across demographic and lifestyle risk factors.",
};

export default function DashboardPage() {
    const data = loadHeartData();
    return (
        <main>
            <div style={{ paddingTop: "56px" }}>
                <div className="max-w-7xl mx-auto px-6 pt-6">
                    <Link
                        href="/"
                        style={{
                            fontFamily: "var(--font-dm-mono)",
                            fontSize: "11px",
                            color: "var(--text-muted)",
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            letterSpacing: "0.1em",
                        }}
                    >
                        ← Back to Story
                    </Link>
                </div>
                <InteractiveDashboard data={data} />
            </div>
        </main>
    );
}
