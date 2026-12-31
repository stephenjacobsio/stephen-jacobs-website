import React from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  minimal?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, minimal = false }) => {
  const { title, description, longDescription, technologies, imageUrl, githubUrl, demoUrl } = project;

  return (
    <Card padding="none" className="h-full min-w-0 flex flex-col overflow-hidden">
      {imageUrl && (
        <div className="relative w-full aspect-[3/2] overflow-hidden rounded-t-lg bg-gray-100 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
          <Image
            src={imageUrl}
            alt={`Screenshot of ${title}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
            className="object-contain"
          />
        </div>
      )}
      
      <CardHeader>
        <CardTitle className="font-mono text-lg leading-snug font-semibold text-gray-900 group-hover:text-cyan-600 dark:text-gray-100 dark:group-hover:text-cyan-400 transition-all">
          {title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <p className="font-sans text-base leading-relaxed text-gray-700 dark:text-gray-300 mb-4 [overflow-wrap:anywhere]">
          {minimal ? description : longDescription || description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="flex-wrap gap-2 sm:gap-3 border-t border-gray-200 dark:border-gray-700">
        {githubUrl && (
          <Button 
            href={githubUrl}
            variant="outline"
            size="md"
            className="min-h-11 flex-1 sm:flex-none whitespace-nowrap"
            leftIconName="Github"
            isExternal
          >
            Code
          </Button>
        )}
        
        {demoUrl && (
          <Button 
            href={demoUrl}
            variant="primary"
            size="md"
            className="min-h-11 flex-1 sm:flex-none whitespace-nowrap"
            leftIconName="ExternalLink"
            isExternal
          >
            Live Demo
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;