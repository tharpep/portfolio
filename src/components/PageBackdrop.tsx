import Image from "next/image";
import { preload } from "react-dom";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import { backdrops, type BackdropPage } from "@/data/backdrops";

export default function PageBackdrop({ page }: { page: BackdropPage }) {
  const { photo, box, crop, sizes, fadeDown, fadeAcross } = backdrops[page];
  const atTop = page !== "resume";
  const url = `/images/backdrops/${photo}`;
  const fades = [fadeDown, fadeAcross].filter(Boolean).map((fade) => `/images/backdrops/${fade}`);

  if (atTop) {
    for (const fade of fades) preload(fade, { as: "image", fetchPriority: "high", crossOrigin: "anonymous" });
  }

  return (
    <>
      <AmbientBackdrop photos={[{ id: page, url }]} />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -z-10 overflow-hidden ${box}`}
        style={{ maskImage: fades.map((fade) => `url(${fade})`).join(", "), maskSize: "64px 100%, 100% 64px", maskComposite: "intersect" }}
      >
        <Image src={url} alt="" fill priority={atTop} quality={90} sizes={sizes} className={`object-cover ${crop}`} />
      </div>
    </>
  );
}
