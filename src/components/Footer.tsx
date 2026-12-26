import { links } from "@/lib/links";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-8 text-[15px] text-sage sm:px-8">
        <div>
          <Logo className="-ml-1.5 h-28" />
          <p className="mt-2">A university final year project</p>
        </div>
        <ul className="flex gap-6">
          <li><a href={links.docs} className="transition-colors hover:text-white">Docs</a></li>
          <li><a href={links.repo} className="transition-colors hover:text-white">Source code</a></li>
        </ul>
      </div>
    </footer>
  );
}
