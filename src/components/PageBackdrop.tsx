import Image from "next/image";
import { backdrops, type BackdropPage } from "@/data/backdrops";

export default function PageBackdrop({ page }: { page: BackdropPage }) {
  const { photo, box, crop, fadeDown, fadeAcross } = backdrops[page];

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute -z-10 overflow-hidden ${box}`}>
      <Image src={`/images/backdrops/${photo}`} alt="" fill priority={page !== "resume"} quality={90} sizes="100vw" className={`object-cover ${crop}`} />
      <div className="absolute inset-0 bg-[length:64px_100%]" style={{ backgroundImage: `url(/images/backdrops/${fadeDown})` }} />
      {fadeAcross && <div className="absolute inset-0 bg-[length:100%_64px]" style={{ backgroundImage: `url(/images/backdrops/${fadeAcross})` }} />}
    </div>
  );
}
