import { AnimatedSection } from "./AnimatedSection";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionTitleProps) {
  return (
    <AnimatedSection
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <span className="eyebrow inline-block mb-3">{eyebrow}</span>
      )}
      <h2
        className={`text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight ${
          light ? "text-white" : "text-salon-black"
        }`}
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-gray-300" : "text-gray-400"
          }`}
          style={{ fontFamily: "var(--font-jost)" }}
        >
          {description}
        </p>
      )}
    </AnimatedSection>
  );
}
