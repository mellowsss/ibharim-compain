"use client";

import { useCallback, useEffect, useState } from "react";
import Hero from "./Hero";
import StatsBar from "./StatsBar";
import ComplaintForm from "./ComplaintForm";
import ComplaintFeed from "./ComplaintFeed";
import { createSupabaseClient } from "@/lib/supabase/client";
import type { Complaint, ComplaintType, ReactionKey } from "@/lib/types";
import { DEFAULT_REACTIONS } from "@/lib/types";

function normalize(row: Record<string, unknown>): Complaint {
  const reactions = (row.reactions as Complaint["reactions"]) ?? DEFAULT_REACTIONS;
  return {
    id: row.id as string,
    created_at: row.created_at as string,
    author_name: row.author_name as string,
    body: row.body as string,
    complaint_type: row.complaint_type as ComplaintType,
    reactions: {
      thumbs: reactions.thumbs ?? 0,
      laugh: reactions.laugh ?? 0,
      eyeroll: reactions.eyeroll ?? 0,
    },
  };
}

export default function ComplaintBoard() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [complaintType, setComplaintType] = useState<ComplaintType>("about_ibrahim");
  const [authorName, setAuthorName] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reactingId, setReactingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const supabase = createSupabaseClient();

  const loadComplaints = useCallback(async () => {
    const { data, error: fetchError } = await supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      return;
    }
    setComplaints((data ?? []).map(normalize));
    setError(null);
  }, [supabase]);

  useEffect(() => {
    loadComplaints().finally(() => setLoading(false));

    const channel = supabase
      .channel("complaints-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "complaints" },
        () => {
          loadComplaints();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, loadComplaints]);

  async function handleSubmit() {
    const trimmed = body.trim();
    if (!trimmed) return;

    setSubmitting(true);
    setError(null);

    const name =
      authorName.trim() ||
      (complaintType === "from_ibrahim" ? "Ibrahim" : "Anonymous");

    const { error: insertError } = await supabase.from("complaints").insert({
      author_name: name,
      body: trimmed,
      complaint_type: complaintType,
      reactions: DEFAULT_REACTIONS,
    });

    setSubmitting(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setBody("");
    if (complaintType === "from_ibrahim") {
      setAuthorName("Ibrahim");
    }
    await loadComplaints();
  }

  async function handleReact(id: string, key: ReactionKey) {
    const complaint = complaints.find((c) => c.id === id);
    if (!complaint) return;

    setReactingId(id);
    const next = {
      ...complaint.reactions,
      [key]: (complaint.reactions[key] ?? 0) + 1,
    };

    const { error: updateError } = await supabase
      .from("complaints")
      .update({ reactions: next })
      .eq("id", id);

    setReactingId(null);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, reactions: next } : c))
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <Hero />
      <StatsBar complaints={complaints} />
      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
      <ComplaintForm
        complaintType={complaintType}
        onTypeChange={(t) => {
          setComplaintType(t);
          if (t === "from_ibrahim" && !authorName.trim()) {
            setAuthorName("Ibrahim");
          }
        }}
        authorName={authorName}
        onAuthorChange={setAuthorName}
        body={body}
        onBodyChange={setBody}
        onSubmit={handleSubmit}
        submitting={submitting}
      />
      <ComplaintFeed
        complaints={complaints}
        loading={loading}
        onReact={handleReact}
        reactingId={reactingId}
      />
      <footer className="pb-6 text-center text-xs text-slate-500">
        Built for friends who love Ibrahim — and his complaints.
      </footer>
    </div>
  );
}
