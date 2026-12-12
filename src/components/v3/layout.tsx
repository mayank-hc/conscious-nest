import type { ReactNode } from "react";
import { useVersionBase, V3Header, V3Footer } from "@/components/v3/shell";

const v3Links = [
  { rel: "stylesheet", href: "/v3/css/site.css" },
  { rel: "stylesheet", href: "/v3/css/pages.css" },
];

export function v3HeadLinks() {
  return { links: v3Links };
}

export function V3Layout({ children }: { children: ReactNode }) {
  const base = useVersionBase();
  return (
    <div className="v3-site" data-version={base.slice(1)}>
      <V3Header />
      {children}
      <V3Footer />
    </div>
  );
}

export function versionHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: v3HeadLinks().links,
  };
}
