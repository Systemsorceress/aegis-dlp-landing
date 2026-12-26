import { installer, links } from "@/lib/links";

const link = "mt-auto pt-5 text-mint underline decoration-mint/40 underline-offset-4 transition-colors hover:decoration-mint";

export function GetStarted() {
  return (
    <section id="get-started" aria-labelledby="start-title" className="border-t border-line bg-[#061a11]">
      <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="start-title" className="text-balance font-display text-4xl leading-[1.05] sm:text-5xl">Run it on your own hardware.</h2>
        <div className="mt-10 grid items-start gap-4 lg:grid-cols-3">
          <article className="glass card-hover flex flex-col rounded-2xl p-6">
            <h3 className="text-lg font-semibold">1. Set up the manager</h3>
            <p className="mt-2 leading-relaxed text-sage">Create the database, run the migrations, then start the API and the console.</p>
            <a href={links.managerSetup} className={link}>Manager setup guide</a>
          </article>
          <article id="download" className="glass card-hover flex min-w-0 flex-col rounded-2xl p-6">
            <h3 className="text-lg font-semibold">2. Install the agent</h3>
            <p className="mt-2 leading-relaxed text-sage">For 64-bit Windows 10 (1903 or later) and 11. The installer asks for the manager address and a single-use enrollment code from the console.</p>
            <a
              href={installer.url}
              className="cta-glow mt-5 inline-flex items-center justify-center rounded-full bg-mint px-5 py-3 font-semibold text-ink transition-colors duration-300 hover:bg-[#6ee7b7]"
            >
              Download for Windows ({installer.size})
            </a>
            <ul className="mt-5 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-sage marker:text-mint">
              <li><strong className="font-semibold text-white">Demo build.</strong> It connects only to the project&apos;s own demo manager. For your own manager, build the agent from source.</li>
              <li>It monitors the computer it runs on. Install it only where you have permission.</li>
              <li>
                It includes a webcam model based on Ultralytics YOLOv8, under{" "}
                <a href={links.modelNotice} className="text-mint underline decoration-mint/40 underline-offset-4 transition-colors hover:decoration-mint">AGPL-3.0</a>.
              </li>
              <li>It is not code-signed, so Windows may warn you. Compare the file&apos;s SHA-256 first:</li>
            </ul>
            <p className="mt-2 break-all pl-4 font-mono text-xs leading-relaxed text-mint">{installer.sha256}</p>
            <a href={links.agentInstall} className={link}>Agent installation guide</a>
          </article>
          <article id="cli" className="glass card-hover flex min-w-0 flex-col rounded-2xl p-6">
            <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold">
              Policy check CLI
              <span className="rounded-full border border-amber/40 px-2.5 py-0.5 text-xs font-semibold text-amber">Planned</span>
            </h3>
            <p className="mt-2 leading-relaxed text-sage">There is no policy check command yet. You can already run the real PII detector against its test set from the repository, with the .NET 8 SDK on Windows:</p>
            <pre className="mt-3 whitespace-pre-wrap break-words rounded-lg border border-line bg-ink/70 p-3 text-[13px] leading-relaxed text-mint"><code>dotnet run -c Release --project tools/PiiDetectorEvaluation</code></pre>
            <a href={links.piiEvaluation} className={link}>Latest evaluation results</a>
          </article>
        </div>
      </div>
    </section>
  );
}
