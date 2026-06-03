import type { Complaint } from "@/lib/types";

type Props = {
  complaints: Complaint[];
};

export default function StatsBar({ complaints }: Props) {
  const about = complaints.filter((c) => c.complaint_type === "about_ibrahim").length;
  const from = complaints.filter((c) => c.complaint_type === "from_ibrahim").length;

  const stats = [
    { label: "Total complaints", value: complaints.length, color: "from-sky-500 to-sky-600" },
    { label: "Reports about Ibrahim", value: about, color: "from-emerald-500 to-emerald-600" },
    { label: "From Ibrahim himself", value: from, color: "from-blue-600 to-indigo-600" },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm backdrop-blur"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {s.label}
          </p>
          <p
            className={`mt-1 bg-gradient-to-r ${s.color} bg-clip-text text-3xl font-extrabold text-transparent`}
          >
            {s.value}
          </p>
        </div>
      ))}
    </div>
  );
}
