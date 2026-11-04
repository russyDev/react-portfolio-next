import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";

export const alt = "Blog — PHP, WordPress & WooCommerce articles by Ruslan Kolibabchuk";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Blog",
    title: "Notes on PHP, WordPress and shipping web projects.",
    subtitle: "PHP 8 upgrades, WordPress plugins, WooCommerce performance and more.",
  });
}
