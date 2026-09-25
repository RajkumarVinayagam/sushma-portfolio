import { Download, GraduationCap, Languages, MapPin } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "./Reveal";

export default function Resume() {
  return (
    <section id="resume" className="py-24 sm:py-32" aria-labelledby="resume-heading">
      <div className="container-x">
        <Reveal className="grid gap-10 rounded-3xl border border-navy/10 bg-white p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">Resume</p>
            <h2 id="resume-heading" className="display mt-5 text-4xl font-medium text-navy sm:text-5xl">
              {site.name}
            </h2>
            <p className="mt-2 text-lg text-muted">{site.degree} Student</p>

            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="flex gap-3">
                <GraduationCap size={20} className="mt-0.5 shrink-0 text-blue" aria-hidden />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Education</dt>
                  <dd className="mt-1 text-sm font-medium text-navy">
                    {site.university}
                    <br />
                    <span className="text-muted">Expected graduation: {site.graduation}</span>
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Languages size={20} className="mt-0.5 shrink-0 text-blue" aria-hidden />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Languages</dt>
                  <dd className="mt-1 text-sm font-medium text-navy">{site.languages.join(" · ")}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-blue" aria-hidden />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Location</dt>
                  <dd className="mt-1 text-sm font-medium text-navy">{site.location}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <a href={site.resumeUrl} download className="btn-primary w-full sm:w-auto">
              <Download size={16} aria-hidden /> Download Resume (PDF)
            </a>
            <p className="mt-3 text-xs text-muted">Open to internships in content writing, social media and creative communications.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
