
"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Section from "../ui/Section";
import Card from "../ui/Card";
import Button from "../ui/Button";

const projects = [
    {
        title: "EcoTrack Analytics",
        desc: "A real-time dashboard for monitoring environmental sensors across 50+ locations.",
        tags: ["Next.js", "Supabase", "Recharts"],
        role: "Full Stack",
        link: "#",
    },
    {
        title: "Urban Pulse",
        desc: "Community engagement platform connecting citizens with local government initiatives.",
        tags: ["React", "Mapbox", "Tailwind"],
        role: "Frontend Lead",
        link: "#",
    },
    {
        title: "FinFlow API",
        desc: "High-performance fintech API wrapper ensuring 99.9% uptime for payment processing.",
        tags: ["Node.js", "Express", "Docker"],
        role: "Backend",
        link: "#",
    },
    {
        title: "HealthConnect",
        desc: "Telemedicine appointment scheduling system with integrated video calls.",
        tags: ["WebRTC", "Firebase", "React"],
        role: "Engineer",
        link: "#",
    }
];

export default function Work() {
    const containerRef = useRef(null);

    // Register ScrollTrigger if not already done globally, but we do it here safely
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            // Header reveal
            gsap.from(".work-header", {
                scrollTrigger: {
                    trigger: ".work-header",
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            });

            // Featured Project reveal
            gsap.from(".featured-project", {
                scrollTrigger: {
                    trigger: ".featured-project",
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            });

            // Grid stagger
            gsap.from(".project-card", {
                scrollTrigger: {
                    trigger: ".project-grid",
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out"
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <Section id="work">
            <div ref={containerRef} className="flex flex-col gap-12">
                {/* Header */}
                <div className="work-header max-w-2xl">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Selected Work</h2>
                    <p className="text-text-secondary text-lg">
                        A collection of projects where data meets design.
                        Focused on scalability, performance, and user impact.
                    </p>
                </div>

                {/* Featured Project */}
                <div className="featured-project group relative rounded-[var(--radius-card)] overflow-hidden border border-white/5 bg-dark-surface">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div className="p-8 md:p-12 space-y-6 order-2 md:order-1">
                            <div className="text-electric-teal font-medium tracking-wide text-sm">FEATURED PROJECT</div>
                            <h3 className="text-3xl font-bold">KenGen Operations Portal</h3>
                            <p className="text-text-secondary text-lg">
                                Transformed a legacy manual reporting system into a centralized digital operations portal.
                                Reduced reporting time by 40% and improved data accuracy for the customer operations team.
                            </p>
                            <div className="flex flex-wrap gap-2 pt-2">
                                {["React", "Python", "Data Viz", "PostgreSQL"].map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-xs text-text-secondary border border-white/5">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="pt-4 flex gap-4">
                                <Button>View Case Study</Button>
                                <Button variant="secondary">Live Demo</Button>
                            </div>
                        </div>
                        <div className="h-64 md:h-full w-full bg-gradient-to-br from-gray-800 to-gray-900 relative order-1 md:order-2 overflow-hidden">
                            <div className="absolute inset-0 bg-electric-teal/10 mix-blend-overlay group-hover:bg-electric-teal/20 transition-colors duration-500"></div>
                            {/* Visual Placeholder */}
                            <div className="absolute inset-4 md:inset-8 md:-right-8 bg-dark-charcoal border border-white/10 rounded-tl-xl shadow-2xl opacity-80 group-hover:scale-105 transition-transform duration-500"></div>
                        </div>
                    </div>
                </div>

                {/* Project Grid */}
                <div className="project-grid grid md:grid-cols-2 gap-6">
                    {projects.map((project, idx) => (
                        <Card key={idx} className="project-card group">
                            <div className="flex flex-col h-full justify-between space-y-6">
                                <div>
                                    <h4 className="text-xl font-bold mb-2 group-hover:text-electric-teal transition-colors">{project.title}</h4>
                                    <p className="text-text-secondary text-sm mb-4">{project.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-xs text-text-secondary opacity-60">#{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                                    <span className="text-xs font-medium text-text-secondary uppercase">{project.role}</span>
                                    <a href={project.link} className="text-sm font-medium hover:text-electric-teal flex items-center gap-1">
                                        View Project
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                    </a>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    );
}
