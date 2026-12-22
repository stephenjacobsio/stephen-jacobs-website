import React, { Suspense } from "react";
import Link from "next/link";
import { Terminal, Github, Linkedin, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import type { Project, BlogPost } from "@/types";
import TerminalWindow from "@/components/ui/TerminalWindow";
import SectionHeader from "@/components/ui/SectionHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import Resume from "@/components/sections/Resume";

// Dynamically import heavy components
const BlogCard = dynamic(() => import("@/components/blog/BlogCard"), {
  loading: () => <Skeleton className="h-64 w-full rounded-lg" />,
  ssr: true
});

const ProjectCard = dynamic(() => import("@/components/projects/ProjectCard"), {
  loading: () => <Skeleton className="h-64 w-full rounded-lg" />,
  ssr: true
});

interface HeroSectionProps {
  featuredProjects: Project[];
  featuredPosts: BlogPost[];
}

const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProjects,
  featuredPosts,
}) => {
  const socialLinks = [
    { icon: Github, label: "gh/stephen", href: "https://github.com/stephenjacobsio" },
    { icon: Linkedin, label: "in/stephen", href: "https://www.linkedin.com/in/stephen-lloyd-jacobs/" },
    { icon: Mail, label: "contact@stephenjacobs.io", href: "mailto:contact@stephenjacobs.io" },
  ];

  return (
    <section className="max-w-5xl mx-auto">
      <TerminalWindow path="~/stephen/resume">
        <div className="space-y-10">
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-mono font-bold text-gradient gradient-cyan-blue pb-1">Stephen Jacobs</h1>
            <p className="text-xl font-mono text-gray-700 dark:text-gray-300">
              Software Engineer &amp; Engineering Leader
            </p>
            <p className="font-sans text-base leading-relaxed max-w-3xl text-gray-700 dark:text-gray-300">
              Over a decade of experience building software, integrating systems, and leading engineering teams.
              My background spans C#, .NET, REST APIs, SQL, full-stack applications, and cloud infrastructure.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Stevenson Ranch, CA</p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-4">
            {socialLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/30 transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                <link.icon size={16} className="text-cyan-600 dark:text-cyan-400" />
                <span className="text-sm">{link.label}</span>
              </Link>
            ))}
          </div>

          <Resume />

          {/* Featured Projects */}
          <section className="pt-2">
            <SectionHeader
              title="Featured Projects"
              icon={Terminal}
              action={{ label: "View all projects", href: "/projects" }}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredProjects.map((project) => (
                <Suspense key={project.id} fallback={<Skeleton className="h-64 w-full rounded-lg" />}>
                  <ProjectCard project={project} />
                </Suspense>
              ))}
            </div>
          </section>

          {/* Latest Blog Posts */}
          <section className="pt-2">
            <SectionHeader
              title="Latest Posts"
              icon={Terminal}
              action={{ label: "View all posts", href: "/blog" }}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <Suspense key={post.id} fallback={<Skeleton className="h-64 w-full rounded-lg" />}>
                  <BlogCard post={post} />
                </Suspense>
              ))}
            </div>
          </section>

        </div>
      </TerminalWindow>
    </section>
  );
};

export default HeroSection;