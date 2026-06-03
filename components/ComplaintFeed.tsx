"use client";

import type { Complaint, ReactionKey } from "@/lib/types";
import ComplaintCard from "./ComplaintCard";

type Props = {
  complaints: Complaint[];
  loading: boolean;
  onReact: (id: string, key: ReactionKey) => void;
  reactingId: string | null;
};

export default function ComplaintFeed({
  complaints,
  loading,
  onReact,
  reactingId,
}: Props) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Live feed</h2>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          Updates in real time
        </span>
      </div>

      {loading && (
        <p className="rounded-2xl bg-white/80 px-4 py-8 text-center text-slate-500">
          Loading complaints…
        </p>
      )}

      {!loading && complaints.length === 0 && (
        <p className="rounded-2xl border-2 border-dashed border-slate-200 bg-white/60 px-4 py-10 text-center text-slate-500">
          No complaints yet. Ibrahim’s streak is at zero — for now.
        </p>
      )}

      <ul className="space-y-3">
        {complaints.map((c) => (
          <li key={c.id}>
            <ComplaintCard
              complaint={c}
              onReact={onReact}
              reactingId={reactingId}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
