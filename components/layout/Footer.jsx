import Link from "next/link";

const socialLinks = [
    { name: "LinkedIn", href: "#" },
    { name: "GitHub", href: "#" },
    { name: "X (Twitter)", href: "#" },
    { name: "Email", href: "mailto:hello@example.com" },
];

export default function Footer() {
    return (
        <footer className="bg-dark-surface border-t border-white/5 py-12 md:py-20">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">

                {/* Brand */}
                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">BRENDA.</h3>
                    <p className="text-text-secondary text-sm">
                        Premium customer operations & data insights.
                    </p>
                </div>

                {/* Links */}
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
                    <div className="flex gap-6 text-sm text-text-secondary">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <Link href="#work" className="hover:text-white transition-colors">Work</Link>
                        <Link href="#blogs" className="hover:text-white transition-colors">Blogs</Link>
                        <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
                    </div>

                    <div className="flex gap-4">
                        {socialLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-text-secondary hover:text-electric-teal transition-colors text-sm"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-text-secondary">
                <p>© 2026 Brenda. All rights reserved.</p>
                <p>Built with Next.js, Tailwind & GSAP.</p>
            </div>
        </footer>
    );
}
