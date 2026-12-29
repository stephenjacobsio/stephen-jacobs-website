import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'project-cafelatte',
    title: 'CafeLatte',
    description: 'A .NET 9 coffee shop management API and a hands-on starting point for learning programming fundamentals.',
    longDescription:
      'A coffee shop management API built with C#, ASP.NET Core, EF Core and SQLite. CafeLatte explores Clean Architecture, SOLID, dependency injection, validation and testing while providing a practical foundation for revisiting data structures and algorithms.',
    technologies: ['C#', '.NET 9', 'ASP.NET Core', 'EF Core', 'SQLite', 'xUnit'],
    category: 'Backend Development',
    featured: true,
    githubUrl: 'https://github.com/stephenjacobsio/CafeLatte',
    imageUrl: '',
  },
  {
    id: 'project-2',
    title: 'Grapevine News',
    description: 'A lightweight news reader that brings headlines, personalized feeds, and local weather into one interface.',
    longDescription:
      'A Google News-inspired reader built with React, Vite, and Express. It aggregates publisher RSS feeds, supports topic and publisher filters, bookmarks and reading history, and displays a seven-day weather forecast.',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'RSS', 'Open-Meteo'],
    category: 'Full-Stack Development',
    featured: true,
    githubUrl: 'https://github.com/stephenjacobsio/grapevine-news',
    imageUrl: '',
  },
  {
    id: 'project-task-tie',
    title: 'Task Tie',
    description: 'A self-hosted task manager for organizing projects, daily tasks, and recurring schedules.',
    longDescription:
      'A task management app built with ASP.NET Core and React. Features include projects, priorities, tags, a calendar with recurring tasks, account authentication, and light and dark themes.',
    technologies: ['C#', '.NET 10', 'ASP.NET Core', 'React', 'PostgreSQL', 'Docker Compose'],
    category: 'Full-Stack Development',
    featured: true,
    githubUrl: 'https://github.com/stephenjacobsio/task-tie',
    imageUrl: '',
  },
  {
    id: 'project-endpoint',
    title: 'Endpoint',
    description: 'A self-hosted developer workspace for testing REST APIs and connecting to MCP servers.',
    longDescription:
      'An API client with request collections, environments, response inspection, an interval-based request runner, and MCP tool discovery and invocation. Built with .NET, React, TypeScript, and PostgreSQL for local Docker deployment.',
    technologies: ['C#', '.NET 10', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    category: 'Developer Tools',
    featured: true,
    githubUrl: 'https://github.com/stephenjacobsio/endpoint',
    imageUrl: '',
  },
  {
    id: 'project-3',
    title: 'DevOps Pipeline Optimizer',
    description: 'A smaller-scale project focused on automating CI/CD pipelines for development teams.',
    longDescription:
      'This project automates the setup and optimization of CI/CD pipelines using Jenkins and GitHub Actions. It focuses on streamlining deployment processes, reducing build times, and enhancing team productivity. Ideal for small to medium-sized development teams.',
    technologies: ['Jenkins', 'GitHub Actions', 'Terraform', 'Docker'],
    category: 'DevOps',
    featured: false,
    imageUrl: '',
  },
];