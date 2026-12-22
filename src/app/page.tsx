import { getFeaturedPosts, getFeaturedProjects } from "@/utils";
import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/Hero";
import PageTransition from "@/components/ui/PageTransition";

export default async function Home() {
  const [featuredPosts, featuredProjects] = await Promise.all([
    getFeaturedPosts(2),
    getFeaturedProjects(2),
  ]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <Header />

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <PageTransition>
          <HeroSection
            featuredPosts={featuredPosts}
            featuredProjects={featuredProjects}
          />
        </PageTransition>
      </main>
    </div>
  );
}
