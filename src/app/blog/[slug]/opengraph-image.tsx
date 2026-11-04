import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";
import { posts, getPost } from "../postsData";

export const alt = "Article by Ruslan Kolibabchuk";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  return renderOgImage({
    eyebrow: post ? `Blog · ${post.category}` : "Blog",
    title: post?.title ?? "PHP & WordPress articles",
    subtitle: "By Ruslan Kolibabchuk, senior PHP & WordPress developer",
  });
}
