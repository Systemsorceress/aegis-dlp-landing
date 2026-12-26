import { links } from "@/lib/links";

const parts = [
  { name: "Agent", tech: "C# / .NET service on Windows, with a smaller Linux version", text: "Watches, classifies and enforces on the computer itself. It keeps the last policy it received and applies it offline." },
  { name: "Manager", tech: "Node.js and Express", text: "Receives events over HTTPS and delivers policies. Every computer signs in with its own token." },
  { name: "Central engine", tech: "Part of the manager", text: "Puts events in one format, removes duplicates, rates them and links related ones into a single incident." },
  { name: "Console", tech: "React and Supabase", text: "Shows incidents and alerts live. Administrators need multi-factor authentication." },
];

export function Architecture() {
  return (
    <section id="architecture" aria-labelledby="architecture-title" className="border-t border-line">
      <div className="mx-auto grid max-w-[1360px] gap-x-6 gap-y-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <h2 id="architecture-title" className="text-balance font-display text-4xl leading-[1.05] sm:text-5xl">
            Decisions happen on the device.
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-sage">
            An event travels one way, from the computer to the console. Policies travel back.
          </p>
          <ul className="mt-7 space-y-3">
            <li><a href={links.architecture} className="text-mint underline decoration-mint/40 underline-offset-4 transition-colors hover:decoration-mint">Architecture overview</a></li>
            <li><a href={links.engine} className="text-mint underline decoration-mint/40 underline-offset-4 transition-colors hover:decoration-mint">Central engine design</a></li>
          </ul>
        </div>
        <ol className="lg:col-span-7">
          {parts.map((p, i) => (
            <li key={p.name} className="relative pb-9 pl-9 last:pb-0">
              {i < parts.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-4 w-px bg-gradient-to-b from-mint/60 to-mint/15" />}
              <span aria-hidden="true" className="absolute left-0 top-[7px] size-[15px] rounded-full border border-mint bg-ink shadow-[0_0_12px_rgba(52,211,153,0.45)]" />
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="mt-0.5 text-[15px] text-mint">{p.tech}</p>
              <p className="mt-2 max-w-[58ch] leading-relaxed text-sage">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
