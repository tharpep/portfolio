import Image from "next/image";
import { preload } from "react-dom";
import { backdrops, type BackdropPage } from "@/data/backdrops";

export default function PageBackdrop({ page }: { page: BackdropPage }) {
  const { photo, box, crop, sizes, fadeDown, fadeAcross } = backdrops[page];
  const atTop = page !== "resume";

  if (atTop) {
    for (const fade of [fadeDown, fadeAcross]) {
      if (fade) preload(`/images/backdrops/${fade}`, { as: "image", fetchPriority: "high" });
    }
  }

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute -z-10 overflow-hidden ${box}`}>
      <Image src={`/images/backdrops/${photo}`} alt="" fill priority={atTop} quality={90} sizes={sizes} className={`object-cover ${crop}`} />
      <div className="absolute inset-0 bg-[length:64px_100%]" style={{ backgroundImage: `url(/images/backdrops/${fadeDown})` }} />
      {fadeAcross && <div className="absolute inset-0 bg-[length:100%_64px]" style={{ backgroundImage: `url(/images/backdrops/${fadeAcross})` }} />}
    </div>
  );
}
