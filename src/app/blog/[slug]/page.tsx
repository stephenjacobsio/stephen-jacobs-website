import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogLayout from "@/components/blog/BlogLayout";
import PostPage from "@/components/blog/PostPage";
import { getBlogPosts, getPostBySlug } from "@/services/blogService";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getBlogPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPostBySlug((await params).slug);
  if (!post) notFound();
  const posts = await getBlogPosts();
  return (
    <BlogLayout categories={[...new Set(posts.map(item => item.category))]}
      tags={[...new Set(posts.flatMap(item => item.tags))]} recentPosts={posts.slice(0, 5)}>
      <PostPage post={post} />
    </BlogLayout>
  );
}
