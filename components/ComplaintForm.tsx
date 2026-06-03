"use client";

import type { ComplaintType } from "@/lib/types";

type Props = {
  complaintType: ComplaintType;
  onTypeChange: (type: ComplaintType) => void;
  authorName: string;
  onAuthorChange: (name: string) => void;
  body: string;
  onBodyChange: (body: string) => void;
  onSubmit: () => void;
  submitting: boolean;
};

export default function ComplaintForm({
  complaintType,
  onTypeChange,
  authorName,
  onAuthorChange,
  body,
  onBodyChange,
  onSubmit,
  submitting,
}: Props) {
  const isFromIbrahim = complaintType === "from_ibrahim";

  return (
    <section className="rounded-3xl border border-white/90 bg-white/95 p-5 shadow-lg backdrop-blur sm:p-6">
      <h2 className="text-lg font-bold text-slate-900">File a complaint</h2>
      <p className="mt-1 text-sm text-slate-500">
        {isFromIbrahim
          ? "Ibrahim’s official channel — complain away, king."
          : "Caught Ibrahim in the act? Document it here."}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <TypePill
          active={complaintType === "about_ibrahim"}
          onClick={() => onTypeChange("about_ibrahim")}
          label="Report Ibrahim"
          activeClass="bg-emerald-500 text-white shadow-md"
        />
        <TypePill
          active={isFromIbrahim}
          onClick={() => onTypeChange("from_ibrahim")}
          label="Ibrahim complains"
          activeClass="bg-sky-500 text-white shadow-md"
        />
      </div>

      {isFromIbrahim && (
        <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white">
          <span>✓</span> Official Ibrahim mode
        </p>
      )}

      <form
        className="mt-4 space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
      >
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
          aria-hidden
        />
        <label className="block">
          <span className="text-sm font-medium text-slate-600">Your name</span>
          <input
            type="text"
            value={authorName}
            onChange={(e) => onAuthorChange(e.target.value)}
            placeholder={isFromIbrahim ? "Ibrahim" : "Anonymous friend"}
            maxLength={60}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-sky-300 focus:ring-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-600">Complaint</span>
          <textarea
            value={body}
            onChange={(e) => onBodyChange(e.target.value)}
            placeholder={
              isFromIbrahim
                ? "What’s bothering you today?"
                : "What did Ibrahim complain about?"
            }
            rows={4}
            maxLength={500}
            required
            className="mt-1 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-sky-300 focus:ring-2"
          />
          <span className="mt-1 block text-right text-xs text-slate-400">
            {body.length}/500
          </span>
        </label>
        <button
          type="submit"
          disabled={submitting || !body.trim()}
          className={`w-full rounded-xl py-3.5 text-base font-bold text-white shadow-md transition disabled:cursor-not-allowed disabled:opacity-50 ${
            isFromIbrahim
              ? "bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600"
              : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
          }`}
        >
          {submitting ? "Posting…" : "Post complaint"}
        </button>
      </form>
    </section>
  );
}

function TypePill({
  active,
  onClick,
  label,
  activeClass,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  activeClass: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        active ? activeClass : "bg-slate-100 text-slate-600 hover:bg-slate-200"
      }`}
    >
      {label}
    </button>
  );
}
