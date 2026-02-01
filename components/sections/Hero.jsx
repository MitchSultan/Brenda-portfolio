"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import Button from "../ui/Button";
import Section from "../ui/Section";

export default function Hero() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            tl.from(".hero-text", {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
            })
                .from(".hero-cta", {
                    y: 20,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                }, "-=0.5")
                .from(".hero-visual", {
                    x: 50,
                    opacity: 0,
                    duration: 1.5,
                }, "-=1");

            // Floating animation for orb/visual
            gsap.to(".hero-orb", {
                y: -20,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <Section id="home" className="pt-32 md:pt-48 pb-20 overflow-hidden" containerClass="relative z-10">
            <div ref={containerRef} className="grid md:grid-cols-12 gap-12 items-center">
                {/* Left Content */}
                <div className="md:col-span-7 flex flex-col items-start space-y-8">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                        <span className="hero-text block text-text-primary">Data-focused</span>
                        <span className="hero-text block text-text-secondary">professional.</span>
                    </h1>

                    <p className="hero-text text-lg md:text-xl text-text-secondary max-w-xl leading-relaxed">
                        BSc in Statistics with customer operations experience at KenGen.
                        Bridging the gap between data insights and premium customer experiences.
                    </p>

                    <div className="hero-cta flex flex-wrap gap-4 pt-4">
                        <Button onClick={() => window.location.href = '#work'}>
                            View data projects
                        </Button>
                        <Button variant="secondary" onClick={() => window.location.href = '#contact'}>
                            Download CV
                        </Button>
                    </div>

                    <div className="hero-text pt-12 flex items-center gap-8 text-sm font-medium text-text-secondary">
                        <div className="flex flex-col">
                            <span className="text-white text-xl font-bold font-sora">15+</span>
                            <span>Projects</span>
                        </div>
                        <div className="w-px h-8 bg-white/10"></div>
                        <div className="flex flex-col">
                            <span className="text-white text-xl font-bold font-sora">3+</span>
                            <span>Years Exp</span>
                        </div>
                        <div className="w-px h-8 bg-white/10"></div>
                        <div className="flex flex-col">
                            <span className="text-white text-xl font-bold font-sora">10+</span>
                            <span>Clients</span>
                        </div>
                    </div>
                </div>

                {/* Right Visual */}
                <div className="hero-visual md:col-span-5 relative flex justify-center md:justify-end">
                    <div className="hero-orb w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-electric-teal/20 to-purple-500/20 blur-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

                    <div className="hero-orb relative z-10 w-full max-w-sm bg-dark-surface/50 backdrop-blur-xl border border-white/10 p-6 rounded-[24px] shadow-2xl">
                        {/* Mini Stack Card Visual */}
                        <div className="flex flex-col gap-4">
                            <div className="h-32 rounded-[16px] bg-gradient-to-br from-electric-teal/80 to-teal-600/80 p-4 relative overflow-hidden">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                <span className="relative z-10 text-dark-charcoal font-bold text-lg">Analytics Dashboard</span>
                            </div>
                            <div className="flex justify-between items-center text-sm text-text-secondary">
                                <span>Data Processing</span>
                                <span className="text-electric-teal">98% Match</span>
                            </div>
                            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full w-[85%] bg-electric-teal rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-electric-teal/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        </Section>
    );
}
