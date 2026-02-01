export default function Section({
    children,
    id = "",
    className = "",
    containerClass = "",
}) {
    return (
        <section id={id} className={`py-20 md:py-32 relative ${className}`}>
            <div className={`max-w-7xl mx-auto px-6 md:px-12 ${containerClass}`}>
                {children}
            </div>
        </section>
    );
}
