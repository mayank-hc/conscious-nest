import type { ReactNode } from "react";
import { V3Header, V3Footer } from "@/components/v3/shell";

const v3Links = [
  { rel: "stylesheet", href: "/v3/css/site.css" },
  { rel: "stylesheet", href: "/v3/css/pages.css" },
];

export function v3HeadLinks() {
  return { links: v3Links };
}

export function V3Layout({ children }: { children: ReactNode }) {
  return (
    <div className="v3-site">
      <V3Header />
      {children}
      <V3Footer />
    </div>
  );
}
