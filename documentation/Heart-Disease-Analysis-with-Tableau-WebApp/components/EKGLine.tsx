"use client";

import { useEffect, useRef } from "react";

export default function EKGLine() {
    const pathRef = useRef<SVGPathElement>(null);

    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    path.style.transition = "stroke-dashoffset 3s cubic-bezier(0.25, 0.1, 0.25, 1)";
                    path.style.strokeDashoffset = "0";
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(path);
        return () => observer.disconnect();
    }, []);

    return (
        <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none overflow-hidden">
            <svg
                viewBox="0 0 1440 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                preserveAspectRatio="none"
            >
                <path
                    ref={pathRef}
                    d="M0,40 L120,40 L140,40 L150,20 L165,65 L175,10 L185,60 L195,40 L210,40 L240,40 L260,40 L280,40 L300,40 L320,40 L350,40 L375,40 L390,20 L405,65 L415,10 L425,60 L435,40 L450,40 L490,40 L530,40 L560,40 L590,40 L620,40 L650,40 L680,40 L710,40 L725,20 L740,65 L750,10 L760,60 L770,40 L800,40 L840,40 L880,40 L920,40 L960,40 L995,40 L1010,20 L1025,65 L1035,10 L1045,60 L1055,40 L1100,40 L1140,40 L1180,40 L1220,40 L1260,40 L1300,40 L1340,40 L1380,40 L1440,40"
                    stroke="var(--accent-red)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.7"
                    style={{ filter: "drop-shadow(0 0 4px var(--accent-red))" }}
                />
            </svg>
        </div>
    );
}
