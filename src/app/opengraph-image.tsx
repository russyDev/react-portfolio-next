import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";

export const alt = "Ruslan Kolibabchuk — Senior PHP & WordPress Developer";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Portfolio",
    title: "Senior PHP & WordPress developer for US teams.",
    subtitle: "15 years of PHP, Laravel, WordPress and WooCommerce, plus React and Next.js.",
  });
}
