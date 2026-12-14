import wordmark from "@/assets/logo-wordmark.png";
import fullLogo from "@/assets/logo-full.png";

export function BrandLogo({ full = false, light = false }: { full?: boolean; light?: boolean }) {
  return <img
    src={full ? fullLogo : wordmark}
    alt={full ? "Conscious Nest — Breaking old patterns, building deeper connections" : "Conscious Nest"}
    width={1200}
    height={full ? 494 : 335}
    loading={full ? "lazy" : "eager"}
    className={`cn-brand-logo${full ? " cn-brand-logo-full" : ""}${light ? " cn-brand-logo-light" : ""}`}
  />;
}