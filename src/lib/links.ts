// Every external link on the page. All of them are files on the main branch of
// the project's public repository.
const repo = "https://github.com/eimanjaved24/Aegis-DLP";
const file = (path: string) => `${repo}/blob/main/${path}`;

/** A file in public/, also when the site is served below a base path. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

/** The agent installer: a release file, because GitHub Pages does not take files over 100 MB. */
export const installer = {
  url: "https://github.com/Systemsorceress/aegis-dlp-landing/releases/download/agent-v1.0.0/AegisAgent-Setup.exe",
  size: "143 MB",
  sha256: "0E16B240A9804E893F9C14BC90CAB657CCE773AB7C4C9ABA1D4C9CA4FA3A8497",
};

export const links = {
  repo,
  docs: `${repo}/tree/main/docs`,
  managerSetup: file("README.md#1-create-the-supabase-project-and-run-the-migrations"),
  agentInstall: file("README.md#7-installrun-the-agent"),
  architecture: file("README.md#architecture"),
  engine: file("docs/CENTRAL_SECURITY_ENGINE_ARCHITECTURE.md"),
  moduleStatus: file("docs/FINAL_MODULE_STATUS_MATRIX.md"),
  modelNotice: file("WebcamPrivacy/LiveDemo/Model/fine-tuned/LICENSE-NOTICE.md"),
  piiEvaluation: file("docs/performance/pii-evaluation.md"),
};

export const navigation = [
  { label: "How it Detects", href: "#how-it-detects" },
  { label: "Policy Sandbox", href: "#policy-sandbox" },
  { label: "Architecture", href: "#architecture" },
  { label: "Docs", href: links.docs },
];
