import { useState } from "react";
import {
  Activity,
  Bot,
  Check,
  Gauge,
  GitBranch,
  Radio,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";

type ProviderId = "claude" | "codex";

const providers = {
  claude: {
    name: "Claude Code",
    eyebrow: "Anthropic Agent SDK",
    status: "SDK connected",
    model: "Runtime selected",
    effort: "Capability driven",
    speed: "Fast available",
    capabilities: [
      { icon: Radio, title: "Native live sessions", body: "Stream turns, tools, reasoning, and agent activity directly from Claude's runtime." },
      { icon: Target, title: "Goals and structured tasks", body: "Follow native goal progress, task owners, dependencies, elapsed time, and completion state." },
      { icon: RotateCcw, title: "File checkpoints", body: "Rewind files to a Claude checkpoint, with deterministic edit reversal as a fallback." },
      { icon: Users, title: "Agent controls", body: "Inspect background agents, open their sessions, and stop active tasks from the dashboard." },
    ],
  },
  codex: {
    name: "OpenAI Codex",
    eyebrow: "Persistent app server",
    status: "App server connected",
    model: "Runtime selected",
    effort: "Capability driven",
    speed: "Fast / Ultra by model",
    capabilities: [
      { icon: Activity, title: "Native threads and turns", body: "Start, resume, steer, and interrupt Codex work through its persistent control plane." },
      { icon: Sparkles, title: "Capability discovery", body: "Models, reasoning levels, image support, personalities, and speed tiers come from the installed runtime." },
      { icon: Target, title: "Long-running goals", body: "Give Codex a durable objective, optional token budget, and a visible progress surface." },
      { icon: ShieldCheck, title: "Runtime approvals", body: "Review command, file, and network requests—including approvals raised by nested agents." },
    ],
  },
} as const;

const shared = ["Live steering", "Usage and limits", "MCP controls", "Session restore", "Branching", "Network access"];

export default function ProviderConsole() {
  const [selected, setSelected] = useState<ProviderId>("claude");
  const provider = providers[selected];
  const isClaude = selected === "claude";

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#09090f] shadow-2xl shadow-black/30">
      <div className="flex flex-col border-b border-white/[0.06] bg-white/[0.015] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-red-500/60" />
          <span className="h-2 w-2 rounded-full bg-amber-500/60" />
          <span className="h-2 w-2 rounded-full bg-emerald-500/60" />
          <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">provider control bus</span>
        </div>
        <div className="flex gap-1 px-3 pb-3 sm:pb-0">
          {(Object.keys(providers) as ProviderId[]).map((id) => {
            const item = providers[id];
            const active = id === selected;
            return (
              <button
                type="button"
                key={id}
                onClick={() => setSelected(id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? id === "claude"
                      ? "bg-orange-500/10 text-orange-300 ring-1 ring-orange-500/25"
                      : "bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/25"
                    : "text-zinc-600 hover:bg-white/[0.03] hover:text-zinc-400"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
        <div className="border-b border-white/[0.06] p-5 lg:border-b-0 lg:border-r">
          <div className="mb-6 flex items-start justify-between gap-3">
            <div>
              <div className={`mb-2 font-mono text-[10px] uppercase tracking-[0.18em] ${isClaude ? "text-orange-400/70" : "text-emerald-400/70"}`}>
                {provider.eyebrow}
              </div>
              <div className="flex items-center gap-2.5">
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${isClaude ? "border-orange-500/20 bg-orange-500/10 text-orange-300" : "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"}`}>
                  <Bot className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold">{provider.name}</h3>
              </div>
            </div>
            <span className="mt-1 flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-500/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-emerald-400/70">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Live
            </span>
          </div>

          <div className="space-y-2 font-mono text-[11px]">
            {[
              ["transport", provider.status],
              ["model", provider.model],
              ["reasoning", provider.effort],
              ["speed", provider.speed],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-4 rounded-lg border border-white/[0.04] bg-white/[0.02] px-3 py-2.5">
                <span className="text-zinc-600">{label}</span>
                <span className="truncate text-zinc-300">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-wider text-zinc-600">
              <Gauge className="h-3 w-3" /> Shared instruments
            </div>
            <div className="flex flex-wrap gap-1.5">
              {shared.map((item) => (
                <span key={item} className="rounded-md border border-white/[0.05] bg-white/[0.02] px-2 py-1 text-[10px] text-zinc-500">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-px bg-white/[0.04] sm:grid-cols-2">
          {provider.capabilities.map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-[#0c0c13] p-5 transition-colors hover:bg-[#101019]">
              <div className={`mb-4 flex h-8 w-8 items-center justify-center rounded-lg ${isClaude ? "bg-orange-500/10 text-orange-300" : "bg-emerald-500/10 text-emerald-300"}`}>
                <Icon className="h-4 w-4" />
              </div>
              <h4 className="text-sm font-semibold text-zinc-200">{title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">{body}</p>
              <div className="mt-4 flex items-center gap-1.5 text-[10px] text-zinc-700">
                <Check className="h-3 w-3 text-emerald-500/60" /> Provider-native
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-white/[0.015] px-5 py-3 text-[10px] text-zinc-600">
        <span className="flex items-center gap-1.5"><GitBranch className="h-3 w-3" /> One interface. Native controls underneath.</span>
        <span className="flex items-center gap-1.5 font-mono uppercase tracking-wider"><Zap className="h-3 w-3 text-blue-400/60" /> Capabilities detected live</span>
      </div>
    </div>
  );
}
