export default function Input({
    type = "text",
    placeholder,
    className = "",
    ...props
}) {
    return (
        <input
            type={type}
            placeholder={placeholder}
            className={`w-full bg-dark-surface border border-white/10 rounded-[var(--radius-button)] px-4 py-3 text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-electric-teal focus:ring-1 focus:ring-electric-teal transition-all duration-300 ${className}`}
            {...props}
        />
    );
}
