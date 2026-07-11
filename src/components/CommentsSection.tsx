"use client";

import { useState } from "react";
import Image from "next/image";
import { ThumbsUp, ThumbsDown, ArrowUpDown } from "lucide-react";
import { Comment } from "@/types";

export default function CommentsSection({
  comments,
}: {
  comments: Comment[];
}) {
  const [draft, setDraft] = useState("");

  return (
    <div className="py-4">
      <div className="mb-4 flex items-center gap-6">
        <h2 className="text-lg font-semibold">{comments.length} Comments</h2>
        <button className="flex items-center gap-2 text-sm font-medium text-neutral-700">
          <ArrowUpDown size={16} />
          Sort by
        </button>
      </div>

      <div className="mb-6 flex items-start gap-3">
        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-200">
          <Image
            src="https://i.pravatar.cc/150?u=current-user"
            alt="You"
            fill
            sizes="36px"
            className="object-cover"
          />
        </div>
        <div className="flex-1">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add a comment..."
            className="w-full border-b border-neutral-300 bg-transparent pb-1 text-sm outline-none focus:border-neutral-900"
          />
          {draft && (
            <div className="mt-2 flex justify-end gap-2">
              <button
                onClick={() => setDraft("")}
                className="rounded-full px-4 py-2 text-sm font-medium hover:bg-neutral-100"
              >
                Cancel
              </button>
              <button
                onClick={() => setDraft("")}
                className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
              >
                Comment
              </button>
            </div>
          )}
        </div>
      </div>

      <ul className="flex flex-col gap-5">
        {comments.map((c) => (
          <li key={c.id} className="flex items-start gap-3">
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-200">
              <Image
                src={c.avatar}
                alt={c.author}
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-medium">{c.author}</span>
                <span className="text-xs text-neutral-500">{c.timeAgo}</span>
              </div>
              <p className="mt-0.5 text-sm text-neutral-900">{c.text}</p>
              <div className="mt-1 flex items-center gap-3 text-neutral-600">
                <button className="flex items-center gap-1.5 hover:text-neutral-900">
                  <ThumbsUp size={15} />
                  <span className="text-xs">{c.likes}</span>
                </button>
                <button className="hover:text-neutral-900">
                  <ThumbsDown size={15} />
                </button>
                <button className="text-xs font-medium hover:text-neutral-900">
                  Reply
                </button>
              </div>
              {!!c.replies && c.replies > 0 && (
                <button className="mt-2 flex items-center gap-2 text-sm font-medium text-blue-700">
                  {c.replies} {c.replies === 1 ? "reply" : "replies"}
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
