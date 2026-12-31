import { Briefcase, GraduationCap } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { workExperience } from "@/data/work-experience";
import { education } from "@/data/education";

export default function Resume() {
  return (
    <div className="space-y-8">
      <section aria-label="Professional experience">
        <SectionHeader title="Professional Experience" icon={Briefcase} />
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {workExperience.map((job) => (
            <article key={job.company + job.title} className="py-5 sm:py-6 first:pt-0 last:pb-0">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="font-sans text-lg leading-snug font-semibold text-gray-900 dark:text-gray-100">
                  {job.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:text-right sm:shrink-0">
                  {job.period}
                </p>
              </div>
              <p className="text-base font-medium leading-relaxed text-cyan-700 dark:text-cyan-400 mt-1">
                {job.company}
              </p>
              <ul className="mt-3 space-y-2 list-disc pl-5 font-sans text-base leading-relaxed text-gray-700 dark:text-gray-300">
                {job.description.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section aria-label="Education">
        <SectionHeader title="Education" icon={GraduationCap} />
        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((entry) => (
            <article key={entry.school} className="font-sans">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">{entry.degree}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{entry.school} · {entry.period}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
