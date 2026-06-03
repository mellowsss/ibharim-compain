export type ComplaintType = "about_ibrahim" | "from_ibrahim";

export type ReactionKey = "thumbs" | "laugh" | "eyeroll";

export type Reactions = Record<ReactionKey, number>;

export type Complaint = {
  id: string;
  created_at: string;
  author_name: string;
  body: string;
  complaint_type: ComplaintType;
  reactions: Reactions;
};

export const DEFAULT_REACTIONS: Reactions = {
  thumbs: 0,
  laugh: 0,
  eyeroll: 0,
};
