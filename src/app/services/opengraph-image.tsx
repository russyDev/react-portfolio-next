import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";

export const alt = "Web development services — Ruslan Kolibabchuk";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Services",
    title: "PHP, WordPress and full-stack development.",
    subtitle: "Custom PHP, Laravel, WordPress plugins, WooCommerce, React and Next.js.",
  });
}
