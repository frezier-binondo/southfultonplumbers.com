import { BlogPost } from "./blog-types";
import { BLOG_PART_1 } from "./blog-part1";
import { BLOG_PART_2 } from "./blog-part2";

export type { BlogPost } from "./blog-types";

export const BLOG_POSTS: BlogPost[] = [...BLOG_PART_1, ...BLOG_PART_2];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
