import { contact } from "@/data/contact";
import React, { Suspense } from "react";
import { Terminal, Github, Linkedin, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import type { Project } from "@/types";
import TerminalWindow from "@/components/ui/TerminalWindow";
import SectionHeader from "@/components/ui/SectionHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import Resume from "@/components/sections/Resume";
import CopyEmailButton from "@/components/ui/CopyEmailButton";

// Dynamically import heavy components

const ProjectCard = dynamic(() => import("@/components/projects/ProjectCard"), {
  loading: () => <Skeleton className="h-64 w-full rounded-lg" />,
  ssr: true
});

interface HeroSectionProps {
  featuredProjects: Project[];
}

const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProjects,
}) => {
  const socialLinks = [
    { icon: Github, label: "GitHub", href: contact.github },
    { icon: Linkedin, label: "LinkedIn", href: contact.linkedin },
  ];

  return (
    <section className="max-w-5xl mx-auto">
      <TerminalWindow path="~/stephen/resume">
        <div className="space-y-8 sm:space-y-10">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl leading-tight font-mono font-bold text-gradient gradient-cyan-blue pb-1">Stephen Jacobs</h1>
            <p className="text-lg sm:text-xl font-sans font-medium leading-relaxed text-gray-700 dark:text-gray-300">
              Software Engineer | .NET &amp; API Integrations
            </p>
            <p className="font-sans text-base leading-relaxed max-w-[65ch] text-gray-700 dark:text-gray-300">
              Over a decade of experience building reliable software, integrating systems, and delivering cloud-based applications.
              My background spans C#, .NET, REST APIs, SQL, full-stack applications, and cloud infrastructure.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Stevenson Ranch, CA</p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("https://") ? "_blank" : undefined}
                rel={link.href.startsWith("https://") ? "noopener noreferrer" : undefined}
                className="inline-flex min-h-11 items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/30 transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                <link.icon size={16} className="text-cyan-600 dark:text-cyan-400" />
                <span className="text-sm">{link.label}</span>
              </a>
            ))}
            <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-11 min-w-0 max-w-full items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/30 border border-gray-200 dark:border-gray-700"
              >
                <Mail size={16} className="shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span className="text-sm [overflow-wrap:anywhere]">{contact.email}</span>
              </a>
              <CopyEmailButton email={contact.email} />
            </div>
          </div>

          {/* Featured Projects */}
          <section className="pt-2">
            <SectionHeader
              title="Featured Projects"
              icon={Terminal}
              action={{ label: "View all projects", href: "/projects" }}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {featuredProjects.map((project) => (
                <Suspense key={project.id} fallback={<Skeleton className="h-64 w-full rounded-lg" />}>
                  <ProjectCard project={project} minimal />
                </Suspense>
              ))}
            </div>
          </section>

          <Resume />
        </div>
      </TerminalWindow>
    </section>
  );
};

export default HeroSection;
