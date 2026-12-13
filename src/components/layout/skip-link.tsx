import { getContent } from "@/content";

export function SkipLink() {
  const { layout } = getContent();
  return (
    <a
      href="#main-content"
      className="rounded-pill bg-forest-700 shadow-lift fixed start-4 top-3 z-50 -translate-y-24 px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
    >
      {layout.skipToContent}
    </a>
  );
}
