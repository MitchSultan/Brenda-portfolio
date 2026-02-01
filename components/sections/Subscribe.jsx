"use client";
import Section from "../ui/Section";
import Button from "../ui/Button";
import Input from "../ui/Input";

export default function Subscribe() {
    return (
        <Section id="subscribe" className="py-20">
            <div className="bg-gradient-to-br from-dark-surface to-dark-charcoal border border-white/5 rounded-[24px] p-8 md:p-16 text-center relative overflow-hidden">

                {/* Glow Effect */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-electric-teal/10 blur-[80px] rounded-full pointer-events-none"></div>

                <div className="relative z-10 max-w-xl mx-auto space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold">Join the inner circle</h2>
                    <p className="text-text-secondary text-lg">
                        Weekly insights on UI engineering, growth strategies, and customer ops.
                        No spam, unsubscribe anytime.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 pt-4" onSubmit={(e) => e.preventDefault()}>
                        <Input placeholder="Enter your email" className="flex-grow" />
                        <Button type="submit">Subscribe</Button>
                    </form>
                </div>
            </div>
        </Section>
    );
}
