"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Section from "../ui/Section";
import Card from "../ui/Card";

const blogs = [
    {
        title: "Optimizing Next.js for Performance",
        excerpt: "Deep dive into server components, image optimization, and route handling.",
        date: "Oct 12, 2025",
        category: "Development",
        readTime: "5 min read"
    },
    {
        title: "The Future of Customer Operations",
        excerpt: "How AI and data analytics are reshaping the way we interact with customers.",
        date: "Sep 28, 2025",
        category: "Strategy",
        readTime: "4 min read"
    },
    {
        title: "Designing for Dark Mode",
        excerpt: "Best practices for accessible and visually stunning dark user interfaces.",
        date: "Sep 15, 2025",
        category: "Design",
        readTime: "6 min read"
    }
];

export default function Blog() {
    const containerRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            gsap.from(".blog-card", {
                scrollTrigger: {
                    trigger: ".blog-grid",
                    start: "top 80%"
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
        <Section id="blogs">
            <div ref={containerRef}>
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest Writing</h2>
                        <p className="text-text-secondary text-lg">Thoughts on technology, data, and design.</p>
                    </div>
                    <a href="#" className="text-electric-teal hover:text-white transition-colors font-medium flex items-center gap-2">
                        View all articles
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                </div>

                <div className="blog-grid grid md:grid-cols-3 gap-6">
                    {blogs.map((post, idx) => (
                        <Card key={idx} className="blog-card group cursor-pointer">
                            <div className="flex flex-col h-full">
                                <div className="flex items-center gap-3 text-xs text-text-secondary mb-3">
                                    <span className="text-electric-teal font-medium">{post.category}</span>
                                    <span>•</span>
                                    <span>{post.date}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-3 group-hover:text-electric-teal transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-text-secondary text-sm mb-6 flex-grow">
                                    {post.excerpt}
                                </p>
                                <div className="text-xs text-text-secondary border-t border-white/5 pt-4">
                                    {post.readTime}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    );
}
