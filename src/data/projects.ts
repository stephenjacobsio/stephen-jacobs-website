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
    description: 'A personalized news aggregator that uses machine learning to curate content based on user preferences.',
    longDescription:
      'Grapevine News is a next-generation news aggregator. It uses machine learning algorithms to analyze reading habits and provide a curated feed tailored to the user. The platform features a clean UI, offline reading support, and integration with popular social media platforms.',
    technologies: ['Python', 'Flask', 'React', 'Scikit-learn', 'PostgreSQL'],
    category: 'Machine Learning',
    featured: true,
    githubUrl: 'https://github.com/stephenjacobsio/grapevine-news',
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