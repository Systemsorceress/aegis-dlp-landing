// The interactive policy preview. Everything here is a fixed illustration: no
// text is scanned and nothing leaves the browser. `today` says what the real
// agent does with that kind of data (docs/FINAL_MODULE_STATUS_MATRIX.md).
export type ThreatId = "secret" | "pii" | "code";

export const threats: { id: ThreatId; label: string; ms: number; today: string }[] = [
  { id: "secret", label: "Secret Key", ms: 1.8, today: "Pasting keys and tokens from the clipboard can be blocked." },
  { id: "pii", label: "PII / SSN", ms: 2.1, today: "Cards, IBANs, CNICs and passports are found. US SSNs are planned." },
  { id: "code", label: "Source Code", ms: 2.4, today: "Recognised on the clipboard, but not blocked." },
];

export function preview(selected: ReadonlySet<ThreatId>) {
  const chosen = threats.filter((t) => selected.has(t.id));
  if (chosen.length === 0) return null;
  const ms = Math.max(...chosen.map((t) => t.ms)) + (chosen.length - 1) * 0.3;
  const action = selected.has("secret")
    ? "Redacted & Quarantined"
    : selected.has("pii") && selected.has("code")
      ? "Masked & Held for Review"
      : selected.has("pii")
        ? "Masked & Alert Raised"
        : "Held for Review";
  return { chosen, time: `${ms.toFixed(1)}ms`, action };
}
