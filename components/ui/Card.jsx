"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Card({ children, className = "", hover = true }) {
    const cardRef = useRef(null);

    useEffect(() => {
        if (!hover) return;
        const el = cardRef.current;
        if (!el) return;

        const ctx = gsap.context(() => {
            el.addEventListener("mouseenter", () => {
                gsap.to(el, {
                    y: -5,
                    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)",
                    borderColor: "rgba(45, 212, 191, 0.3)",
                    duration: 0.3,
                    ease: "power2.out",
                });
            });
            el.addEventListener("mouseleave", () => {
                gsap.to(el, {
                    y: 0,
                    boxShadow: "none",
                    borderColor: "rgba(255,255,255,0.05)",
                    duration: 0.3,
                    ease: "power2.out",
                });
            });
        }, el);

        return () => ctx.revert();
    }, [hover]);

    return (
        <div
            ref={cardRef}
            className={`bg-dark-surface p-6 rounded-[var(--radius-card)] border border-white/5 transition-colors ${className}`}
        >
            {children}
        </div>
    );
}
