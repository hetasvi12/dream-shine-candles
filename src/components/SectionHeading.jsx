import Reveal from "./Reveal";

/**
 * Consistent editorial section heading.
 * align: "left" | "center", tone: "light" (on dark bg) | "dark"
 */
export default function SectionHeading({ eyebrow, title, description, align = "center", tone = "dark" }) {
  const isCenter = align === "center";
  return (
    <Reveal className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`eyebrow mb-3 ${tone === "light" ? "text-caramel" : ""}`}>{eyebrow}</p>
      )}
      <h2
        className={`font-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem] ${
          tone === "light" ? "text-ivory" : "text-espresso"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-[15px] leading-relaxed ${tone === "light" ? "text-beige/80" : "text-brown/85"}`}>
          {description}
        </p>
      )}
      <span
        className={`mt-6 block h-px w-14 bg-gold/80 ${isCenter ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
    </Reveal>
  );
}
