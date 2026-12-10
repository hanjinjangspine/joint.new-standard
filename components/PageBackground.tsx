import type { CSSProperties, ReactNode } from "react";
import { getSectionArtwork } from "@/lib/section-backgrounds";

type PageBackgroundProps = {
  artwork: string;
  children: ReactNode;
};

export default function PageBackground({ artwork, children }: PageBackgroundProps) {
  const image = getSectionArtwork(artwork);
  if (!image) return children;

  return (
    <div className="page-background" data-page-background={artwork} style={{ "--page-artwork": image } as CSSProperties}>
      <div aria-hidden="true" className="page-background__artwork" />
      {children}
    </div>
  );
}
