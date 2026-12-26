import Image from "next/image";
import { asset } from "@/lib/links";

/** The horizontal logo (1170 x 450, transparent, for dark backgrounds). Set its height with a class. */
export function Logo({ className, preload }: { className: string; preload?: boolean }) {
  return (
    <Image src={asset("/aegis-logo-horizontal-1170.png")} alt="Aegis DLP, endpoint data loss prevention" width={1170} height={450} sizes="300px" preload={preload} className={`w-auto ${className}`} />
  );
}
