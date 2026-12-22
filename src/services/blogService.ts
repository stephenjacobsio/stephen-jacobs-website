import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type { BlogPost } from "@/types";
import { format, parseISO } from "date-fns";

const postsDirectory = path.join(process.cwd(), "content", "posts");

/** Read repository Markdown at build time, with one file per URL slug. */
export const getBlogPosts = async (): Promise<BlogPost[]> => {
  const files = (await fs.readdir(postsDirectory)).filter(file => file.endsWith(".md"));
  const posts = await Promise.all(files.map(async file => {
    const { data, content } = matter(await fs.readFile(path.join(postsDirectory, file), "utf8"));
    const slug = file.slice(0, -3);
    if (
      typeof data.title !== "string" || typeof data.excerpt !== "string" ||
      typeof data.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
      Number.isNaN(Date.parse(data.date)) ||
      typeof data.category !== "string" || !Array.isArray(data.tags) ||
      data.tags.some((tag: unknown) => typeof tag !== "string")
    ) {
      throw new Error(`Invalid blog frontmatter in ${file}`);
    }
    return {
      id: typeof data.id === "string" ? data.id : slug,
      slug,
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
      category: data.category,
      tags: data.tags,
      featured: data.featured === true,
      content,
      readTime: `${Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200))} min read`,
    };
  }));
  return posts.sort((a, b) => b.date.localeCompare(a.date));
};

export const getFeaturedPosts = async (limit?: number): Promise<BlogPost[]> =>
  (await getBlogPosts()).filter(post => post.featured).slice(0, limit);

export const getPostBySlug = async (slug: string): Promise<BlogPost | undefined> =>
  (await getBlogPosts()).find(post => post.slug === slug);

export const groupPostsByDate = async (): Promise<Record<number, Record<string, BlogPost[]>>> => {
  const posts = await getBlogPosts();
  return posts.reduce((acc, post) => {
    const date = parseISO(post.date);
    const year = date.getFullYear();
    const month = format(date, "MMMM");
    acc[year] ||= {};
    acc[year][month] ||= [];
    acc[year][month].push(post);
    return acc;
  }, {} as Record<number, Record<string, BlogPost[]>>);
};
