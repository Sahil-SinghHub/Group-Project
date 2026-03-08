"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const mouse = useRef({ x: 0, y: 0 });
    const ring = useRef({ x: 0, y: 0 });
    const rafId = useRef<number>(0);

    useEffect(() => {
        const dot = dotRef.current;
        const ringEl = ringRef.current;
        if (!dot || !ringEl) return;

        const onMove = (e: MouseEvent) => {
            mouse.current = { x: e.clientX, y: e.clientY };
            dot.style.left = e.clientX + "px";
            dot.style.top = e.clientY + "px";
        };

        const animate = () => {
            ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
            ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
            ringEl.style.left = ring.current.x + "px";
            ringEl.style.top = ring.current.y + "px";
            rafId.current = requestAnimationFrame(animate);
        };
        rafId.current = requestAnimationFrame(animate);

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isChart = target.closest("[data-cursor='chart']");
            const isCard = target.closest("[data-cursor='card']");
            const isBtn = target.closest("button") || target.closest("a");

            ringEl.classList.remove("chart-hover", "card-hover");
            dot.style.width = "8px";
            dot.style.height = "8px";

            if (isChart) {
                ringEl.classList.add("chart-hover");
                dot.style.opacity = "0";
            } else if (isCard || isBtn) {
                ringEl.classList.add("card-hover");
                dot.style.width = "6px";
                dot.style.height = "6px";
            }
        };

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseover", onMouseOver);
        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseover", onMouseOver);
            cancelAnimationFrame(rafId.current);
        };
    }, []);

    return (
        <>
            <div id="custom-cursor-dot" ref={dotRef} />
            <div id="custom-cursor-ring" ref={ringRef} />
        </>
    );
}
