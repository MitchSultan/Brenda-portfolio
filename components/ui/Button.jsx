"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Button({
    children,
    onClick,
    variant = "primary",
    className = "",
    type = "button",
}) {
    const buttonRef = useRef(null);

    useEffect(() => {
        const el = buttonRef.current;
        if (!el) return;

        const ctx = gsap.context(() => {
            // Simple hover animation
            el.addEventListener("mouseenter", () => {
                gsap.to(el, { scale: 1.05, duration: 0.3, ease: "power2.out" });
            });
            el.addEventListener("mouseleave", () => {
                gsap.to(el, { scale: 1, duration: 0.3, ease: "power2.out" });
            });
        }, el);

        return () => ctx.revert();
    }, []);

    const baseStyles =
        "inline-flex items-center justify-center px-6 py-3 rounded-[var(--radius-button)] font-medium transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-electric-teal disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary:
            "bg-electric-teal text-dark-charcoal hover:bg-teal-400 shadow-[0_0_15px_var(--color-teal-dim)]",
        secondary:
            "bg-transparent border border-white/10 text-text-primary hover:bg-white/5 hover:border-white/20",
        ghost: "text-text-secondary hover:text-electric-teal",
    };

    return (
        <button
            ref={buttonRef}
            type={type}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
}
