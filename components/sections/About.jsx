"use client";
import Section from "../ui/Section";
import Card from "../ui/Card";

const toolbox = [
    "Next.js", "React", "Tailwind CSS", "GSAP", "Supabase", "Statistics", "Data Analysis", "Customer Ops"
];

export default function About() {
    return (
        <Section id="about" className="bg-dark-charcoal">
            <div className="grid md:grid-cols-2 gap-16 items-start">
                {/* Left: Bio */}
                <div className="space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
                    <p className="text-text-secondary leading-relaxed text-lg">
                        I'm a data-driven professional with a background in Statistics and hands-on experience in customer operations.
                        I specialize in building digital experiences that not only look premium but perform flawlessly.
                    </p>
                    <p className="text-text-secondary leading-relaxed">
                        My approach combines analytical rigor with creative design. Whether it's optimizing user flows for higher conversion
                        or crafting pixel-perfect interfaces, I focus on the intersection of data and design.
                    </p>
                </div>

                {/* Right: What I Do */}
                <div className="space-y-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-white">What I Do</h3>
                        <ul className="space-y-3 text-text-secondary">
                            <li className="flex items-start gap-3">
                                <span className="text-electric-teal mt-1">▹</span>
                                <span>UI Engineering & Component Systems</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-electric-teal mt-1">▹</span>
                                <span>Performance Optimization & SEO</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-electric-teal mt-1">▹</span>
                                <span>Data-Informed Product Design</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-4 text-white">Toolbox</h3>
                        <div className="flex flex-wrap gap-2">
                            {toolbox.map(tool => (
                                <span key={tool} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-text-secondary hover:text-electric-teal hover:border-electric-teal/50 transition-colors cursor-default">
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </div>

                    <Card className="!p-4 border-electric-teal/20 bg-electric-teal/5">
                        <h4 className="text-sm font-bold text-electric-teal mb-1">DESIGN PRINCIPLE</h4>
                        <p className="text-sm text-text-secondary">Accessibility • Speed • Clarity</p>
                    </Card>
                </div>
            </div>
        </Section>
    );
}
