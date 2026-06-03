"use client";

import type { Complaint, ReactionKey } from "@/lib/types";
import { formatRelativeTime } from "@/lib/utils";

const REACTIONS: { key: ReactionKey; emoji: string; label: string }[] = [
  { key: "thumbs", emoji: "👍", label: "Fair point" },
  { key: "laugh", emoji: "😂", label: "Funny" },
  { key: "eyeroll", emoji: "🙄", label: "Classic Ibrahim" },
];

type Props = {
  complaint: Complaint;
  onReact: (id: string, key: ReactionKey) => void;
  reactingId: string | null;
};

export default function ComplaintCard({ complaint, onReact, reactingId }: Props) {
  const isAbout = complaint.complaint_type === "about_ibrahim";
  const busy = reactingId === complaint.id;

  return (
    <article
      className={`rounded-2xl border-2 bg-white/95 p-4 shadow-sm transition ${
        isAbout
          ? "border-emerald-200/80"
          : "border-sky-200/80"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
            isAbout
              ? "bg-emerald-100 text-emerald-800"
              : "bg-sky-100 text-sky-800"
          }`}
        >
          {isAbout ? "Complaint report" : "Ibrahim complains"}
        </span>
        {!isAbout && (
          <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-white">
            Official Ibrahim
          </span>
        )}
        <span className="ml-auto text-xs text-slate-400">
          {formatRelativeTime(complaint.created_at)}
        </span>
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-700">
        {complaint.author_name}
      </p>
      <p className="mt-1 whitespace-pre-wrap text-base leading-relaxed text-slate-800">
        {complaint.body}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {REACTIONS.map((r) => (
          <button
            key={r.key}
            type="button"
            disabled={busy}
            onClick={() => onReact(complaint.id, r.key)}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 disabled:opacity-50"
            title={r.label}
          >
            <span>{r.emoji}</span>
            <span>{complaint.reactions[r.key] ?? 0}</span>
          </button>
        ))}
      </div>
    </article>
  );
}
