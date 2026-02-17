interface SectionTitleProps {
  title: string;
  subtitle?: string;
  englishText?: string;
  dark?: boolean;
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  englishText,
  dark = false,
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`text-center mb-12 ${className}`}>
      {englishText && (
        <p
          className={`font-display italic text-lg mb-2 ${
            dark ? "text-gold" : "text-gold"
          }`}
        >
          {englishText}
        </p>
      )}
      <h2
        className={`font-serif font-bold text-3xl md:text-4xl ${
          dark ? "text-cream" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg ${
            dark ? "text-cream/70" : "text-text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
