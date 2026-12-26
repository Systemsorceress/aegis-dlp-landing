import { LaptopIcon, PulseIcon, SearchIcon } from "./icons";

const features = [
  {
    icon: SearchIcon,
    title: "Discover Everything",
    text: "Checks files for PII as they change, and the clipboard for secrets and source code.",
  },
  {
    icon: LaptopIcon,
    title: "Protect Everywhere",
    text: "USB, clipboard, print, browser uploads and Gmail on Windows.",
    planned: "SaaS, Git and AI prompts",
  },
  {
    icon: PulseIcon,
    title: "Zero Interruption",
    text: "Runs as a background service and steps in only when one of your policies applies.",
  },
];

export function FeatureStrip() {
  return (
    <section aria-label="What Aegis DLP does" className="mx-auto max-w-[1360px] px-5 pb-20 sm:px-8 lg:pb-28">
      <ul className="grid gap-4 md:grid-cols-3">
        {features.map(({ icon: Icon, title, text, planned }) => (
          <li key={title} className="glass card-hover flex gap-4 rounded-2xl p-5">
            <Icon className="mt-0.5 size-7 shrink-0 text-mint drop-shadow-[0_0_9px_rgba(52,211,153,0.6)]" />
            <div>
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-1 text-[15px] leading-relaxed text-sage">{text}</p>
              {planned && (
                <p className="mt-1 text-[13px] text-sage"><span className="font-semibold text-amber">Planned:</span> {planned}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
