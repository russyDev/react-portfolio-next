import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";
import { services, getService } from "../servicesData";

export const alt = "Web development service — Ruslan Kolibabchuk";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type Props = {
  params: { slug: string };
};

export default function Image({ params }: Props) {
  const service = getService(params.slug);

  return renderOgImage({
    eyebrow: service?.ogEyebrow ?? "Services",
    title: service?.h1 ?? "Web development services",
    subtitle: service?.ogSubtitle ?? "Frontend, backend and full-stack delivery.",
  });
}
