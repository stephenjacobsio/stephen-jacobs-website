import Link from "next/link";
import { Mail } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import Resume from "@/components/sections/Resume";

export default function AboutPage() {
  return (
    <PageLayout title="About" path="~/stephen/about">
      <div className="space-y-10">
        <section className="space-y-3">
          <h1 className="text-3xl sm:text-4xl leading-tight font-mono text-cyan-700 dark:text-cyan-400">Stephen Jacobs</h1>
          <p className="font-sans text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            Software engineer and engineering leader with over a decade of experience in enterprise applications, systems integrations, and cloud infrastructure.
          </p>
          <Link href="/contact/" className="inline-flex items-center min-h-11 gap-2 text-sm text-cyan-700 dark:text-cyan-400 hover:underline">
            <Mail size={18} /> Request Resume
          </Link>
        </section>
        <Resume />
      </div>
    </PageLayout>
  );
}
