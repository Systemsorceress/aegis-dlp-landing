import { links } from "@/lib/links";

// Measured results: docs/FINAL_MODULE_STATUS_MATRIX.md (Windows 11, 23 and 24
// December 2026). Change them only together with that document.
const channels = [
  { name: "Files", how: "Reads new and changed files in Documents, Desktop and Downloads.", result: "92.2% precision, 99.1% recall", note: "PII, synthetic data" },
  { name: "USB devices", how: "Blocks storage devices that your policy does not allow.", result: "5 of 5 blocked" },
  { name: "Clipboard", how: "Stops keyboard pastes of card numbers, credentials, keys and tokens.", result: "10 of 10 blocked" },
  { name: "Printing", how: "Checks a print job's content before it reaches the printer.", result: "9 of 10 blocked", note: "PDF printer" },
  { name: "Browser uploads", how: "Holds a file until the agent decides, with the Chrome and Edge extension.", result: "3 of 3 blocked" },
  { name: "Gmail", how: "Checks a message for sensitive data before it goes to an untrusted domain.", result: "2 of 2 blocked" },
];

export function HowItDetects() {
  return (
    <section id="how-it-detects" aria-labelledby="detects-title" className="border-t border-line bg-[#061a11]">
      <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="detects-title" className="max-w-2xl text-balance font-display text-4xl leading-[1.05] sm:text-5xl">
          It reads the content, then checks where it is going.
        </h2>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-sage">
          Card numbers and IBANs are verified by checksum, and the words around a match raise or lower its confidence. Reports carry a masked value, never the original.
        </p>
        <dl className="mt-12 grid gap-x-12 md:grid-cols-2">
          {channels.map((c) => (
            <div key={c.name} className="border-t border-line py-6">
              <dt className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-lg font-semibold">{c.name}</span>
                <span className="text-[15px] tabular-nums text-mint">
                  {c.result}{c.note && <span className="text-sage"> ({c.note})</span>}
                </span>
              </dt>
              <dd className="mt-1.5 max-w-[52ch] leading-relaxed text-sage">{c.how}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[15px] leading-relaxed text-sage">
          These are small tests on one Windows 11 laptop in December 2026.{" "}
          <a href={links.moduleStatus} className="text-mint underline decoration-mint/40 underline-offset-4 transition-colors hover:decoration-mint">
            See every module, its results and its limits
          </a>
        </p>
      </div>
    </section>
  );
}
