import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h2" | "h3";
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  as: Tag = "h2",
}: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`eyebrow ${dark ? "text-sky before:bg-sky" : ""} ${align === "center" ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <Tag
        className={`display mt-5 text-[clamp(2.2rem,5vw,4.25rem)] font-medium ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </Tag>
      {intro && (
        <p className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? "text-white/70" : "text-muted"} ${align === "center" ? "mx-auto" : ""}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
