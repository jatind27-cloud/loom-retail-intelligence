"use client";

import * as React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, CheckCircle2, CircleDot, TriangleAlert } from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { ADOPTION, FEATURE_IMPORTANCE, MODEL_ACCURACY_TREND, MODELS } from "@/data/loom";
import { cn } from "@/lib/utils";

const driftTone: Record<string, { c: string; label: string }> = {
  stable: { c: "#12A150", label: "Stable" },
  improving: { c: "#2F5BEA", label: "Improving" },
  watch: { c: "#C98A00", label: "Watch" },
};

export default function PerformancePage() {
  const live = MODELS.length;
  const healthy = MODELS.filter((m) => m.tone === "good").length;
  const avgAdoption = Math.round(MODELS.reduce((s, m) => s + m.adoption, 0) / MODELS.length);

  return (
    <div>
      <PageHeader
        eyebrow="Model Reporting"
        title="Every model, measured — accuracy, drift and adoption"
        subtitle="A reporting view over the models behind Loom. Value is reported, not asserted: this is where planners and leadership see whether the AI is earning its place."
        right={<Badge variant="success"><Activity className="h-2.5 w-2.5" /> {live} models in production</Badge>}
      />

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Models in production", value: `${live}`, sub: "across 5 modules" },
          { label: "Healthy vs. target", value: `${healthy}/${live}`, sub: "meeting or beating target" },
          { label: "Avg. adoption", value: `${avgAdoption}%`, sub: "of eligible decisions" },
          { label: "Forecast error now", value: "11.2%", sub: "MAPE · from 23.6% legacy" },
        ].map((k, i) => (
          <div key={i} className="rounded-xl border border-black/[0.07] bg-white p-4 shadow-card">
            <div className="label-xs">{k.label}</div>
            <div className="mt-2 font-display text-[22px] font-semibold tracking-tight text-ink">{k.value}</div>
            <div className="mt-0.5 text-[11px] text-muted/65">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Model table */}
      <div className="mt-4">
        <Panel title="Model scorecard" desc="Live performance against the target set at deployment.">
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-black/[0.06] text-left text-[10px] uppercase tracking-wide text-muted/60">
                  <th className="pb-2 font-semibold">Model</th>
                  <th className="pb-2 font-semibold">Module</th>
                  <th className="pb-2 font-semibold">Metric</th>
                  <th className="pb-2 font-semibold">Current</th>
                  <th className="pb-2 font-semibold">Target</th>
                  <th className="pb-2 font-semibold">Drift</th>
                  <th className="pb-2 font-semibold">Adoption</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {MODELS.map((m) => {
                  const meets = m.better === "high" ? m.value >= m.target : m.value <= m.target;
                  const d = driftTone[m.drift];
                  return (
                    <tr key={m.name}>
                      <td className="py-2.5 font-semibold text-ink">{m.name}</td>
                      <td className="py-2.5"><Badge variant="neutral">{m.module}</Badge></td>
                      <td className="py-2.5 text-muted">{m.metric}</td>
                      <td className="py-2.5">
                        <span className={cn("num inline-flex items-center gap-1 font-semibold", meets ? "text-good" : "text-warn")}>
                          {meets ? <CheckCircle2 className="h-3.5 w-3.5" /> : <TriangleAlert className="h-3.5 w-3.5" />}
                          {m.value}
                        </span>
                      </td>
                      <td className="py-2.5 num text-muted">{m.target}</td>
                      <td className="py-2.5">
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium" style={{ color: d.c }}>
                          <CircleDot className="h-3 w-3" /> {d.label}
                        </span>
                      </td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-surface">
                            <div className="h-full rounded-full bg-brand" style={{ width: `${m.adoption}%` }} />
                          </div>
                          <span className="num text-[11px] text-muted">{m.adoption}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {/* Accuracy trend */}
        <Panel title="Forecast accuracy over time" desc="Loom forecast error vs. the legacy baseline (lower is better).">
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MODEL_ACCURACY_TREND} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,27,45,0.06)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} domain={[8, 26]} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid rgba(15,27,45,0.1)" }} formatter={(v: number) => `${v}%`} />
                <Line type="monotone" dataKey="legacy" stroke="#94A3B8" strokeWidth={1.6} strokeDasharray="4 3" dot={false} name="Legacy" />
                <Line type="monotone" dataKey="loom" stroke="#2F5BEA" strokeWidth={2.6} dot={{ r: 3 }} name="Loom" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center gap-4 text-[10px] text-muted/70">
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-brand" /> Loom MAPE</span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-[#94A3B8]" /> Legacy MAPE</span>
          </div>
        </Panel>

        {/* Feature importance */}
        <Panel title="What drives the forecast" desc="Feature contribution to the demand model — Scout signals rank second.">
          <div className="space-y-2.5">
            {FEATURE_IMPORTANCE.map((f) => (
              <div key={f.feature}>
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="text-ink">{f.feature}</span>
                  <span className="num text-muted">{(f.weight * 100).toFixed(0)}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface">
                  <div
                    className={cn("h-full rounded-full", f.feature.includes("Scout") ? "bg-signal" : "bg-brand")}
                    style={{ width: `${f.weight * 100 * 2.6}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 rounded-lg bg-surface/70 px-3 py-2 text-[11px] text-muted">
            Competitor availability from Scout is the second-strongest driver — external market state, not just internal history.
          </p>
        </Panel>
      </div>

      {/* Adoption */}
      <div className="mt-4">
        <Panel title="Adoption & model roll-out" desc="Share of eligible decisions running through Loom, and models live over time.">
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ADOPTION} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,27,45,0.06)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid rgba(15,27,45,0.1)" }} />
                <Line type="monotone" dataKey="adoption" stroke="#2F5BEA" strokeWidth={2.6} dot={{ r: 3 }} name="Adoption %" />
                <Line type="monotone" dataKey="models" stroke="#0E9F97" strokeWidth={2} dot={{ r: 2 }} name="Models live" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center gap-4 text-[10px] text-muted/70">
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-brand" /> Adoption %</span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-signal" /> Models live</span>
          </div>
        </Panel>
      </div>

      <Footnote>
        Illustrative reporting data. Targets are those set at model deployment; drift and adoption are monitored
        continuously in production. This view is for planners and leadership, not for model configuration.
      </Footnote>
    </div>
  );
}
