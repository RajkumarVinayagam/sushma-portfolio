import { BookOpen, Camera, Sparkles, Share2, Globe, PenTool } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const interests = [
  { icon: BookOpen, label: "Reading" },
  { icon: PenTool, label: "Content creation" },
  { icon: Camera, label: "Photography" },
  { icon: Share2, label: "Social media" },
  { icon: Sparkles, label: "Creative projects" },
  { icon: Globe, label: "Digital communication" },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32" aria-labelledby="about-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="About"
            title={
              <span id="about-heading">
                Curious, careful and <span className="italic text-blue">still learning.</span>
              </span>
            }
          />
          <Reveal index={2} className="mt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Interests</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {interests.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 rounded-lg border border-navy/10 px-3 py-2.5 text-sm text-navy">
                  <Icon size={16} className="text-blue" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal index={1} className="space-y-6 text-lg leading-relaxed text-ink/85 lg:col-span-7 lg:pt-10">
          <p>
            I&apos;m currently a second-year BA.B.Ed English student at Pondicherry University, where I&apos;m
            building my strengths in communication, writing and creative expression.
          </p>
          <p>
            Alongside my studies I put those skills to work in a more visual way — creating digital and
            print content for businesses, creators and communities. So far that has meant posters,
            presentations and social media creatives in Canva, written pieces for academic and
            personal projects, and simple web pages built while learning the fundamentals of layout
            and content organisation.
          </p>
          <p>
            Whether it&apos;s a one-page shop pamphlet or a month of social media posts, I enjoy the
            same challenge: taking information and turning it into something clear, attractive and
            genuinely useful. I&apos;m looking for internship opportunities and small projects where I
            can keep growing that craft.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
