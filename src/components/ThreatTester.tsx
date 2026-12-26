"use client";

import { useState } from "react";
import { preview, threats, type ThreatId } from "@/lib/policy-preview";
import { CheckIcon } from "./icons";

export function ThreatTester() {
  const [selected, setSelected] = useState<ReadonlySet<ThreatId>>(new Set<ThreatId>(["secret"]));
  const result = preview(selected);

  const toggle = (id: ThreatId) =>
    setSelected((now) => {
      const next = new Set(now);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <section id="policy-sandbox" aria-labelledby="sandbox-title" className="glass mt-6 max-w-[35rem] rounded-2xl p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="sandbox-title" className="font-semibold">Test a threat in real-time</h2>
        <p className="text-xs text-sage">Interactive policy preview, simulated</p>
      </div>

      <fieldset className="mt-3.5">
        <legend className="sr-only">Threat types to include in the preview</legend>
        <div className="flex flex-wrap gap-2">
          {threats.map((t) => (
            <label
              key={t.id}
              className="flex min-h-10 cursor-pointer select-none items-center gap-2 rounded-full border border-line bg-ink/50 px-3.5 text-sm font-medium text-sage transition-colors duration-300 hover:border-mint/45 hover:text-white has-checked:border-mint/60 has-checked:bg-emerald/20 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-mint"
            >
              <input type="checkbox" name="threat" value={t.id} checked={selected.has(t.id)} onChange={() => toggle(t.id)} className="peer sr-only" />
              <span aria-hidden="true" className="grid size-4 place-items-center rounded-[5px] border border-sage/60 text-transparent transition-colors duration-300 peer-checked:border-mint peer-checked:bg-mint peer-checked:text-ink">
                <CheckIcon className="size-3" strokeWidth={3} />
              </span>
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" aria-atomic="true" className="mt-3.5 min-h-[5.5rem] border-t border-line pt-3.5">
        {/* A new key restarts the entrance animation for every change. */}
        <div key={[...selected].sort().join() || "idle"} className="animate-[result-in_320ms_ease-out]">
          {result ? (
            <>
              <p className="flex items-start gap-2.5 font-medium text-amber">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-amber shadow-[0_0_10px_rgba(251,191,36,0.65)]" />
                <span>Payload inspected in {result.time} → {result.action}</span>
              </p>
              <ul className="mt-2 space-y-1 pl-[1.125rem] text-[13px] leading-snug text-sage">
                {result.chosen.map((t) => (
                  <li key={t.id}><span className="font-medium text-white">{t.label}.</span> In the product today: {t.today}</li>
                ))}
              </ul>
            </>
          ) : (
            <p className="flex items-start gap-2.5 text-sage">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-mint/70" />
              <span>Idle. Select a threat type to see how a policy could respond.</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
