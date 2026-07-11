"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  ThumbsUp,
  ThumbsDown,
  Share2,
  Download,
  MoreHorizontal,
} from "lucide-react";
import { Video } from "@/types";

export default function VideoInfo({ video }: { video: Video }) {
  const [subscribed, setSubscribed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-3 py-3">
      <h1 className="text-lg font-semibold leading-snug sm:text-xl">
        {video.title}
      </h1>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-200">
            <Image
              src={video.channel.avatar}
              alt={video.channel.name}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1 text-sm font-medium">
              <span className="truncate">{video.channel.name}</span>
              {video.channel.verified && (
                <BadgeCheck size={14} className="shrink-0 text-neutral-500" />
              )}
            </div>
            <p className="text-xs text-neutral-600">
              {video.channel.subscribers}
            </p>
          </div>
          <button
            onClick={() => setSubscribed((s) => !s)}
            className={`ml-2 shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              subscribed
                ? "bg-neutral-100 text-neutral-900 hover:bg-neutral-200"
                : "bg-neutral-900 text-white hover:bg-neutral-800"
            }`}
          >
            {subscribed ? "Subscribed" : "Subscribe"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center overflow-hidden rounded-full bg-neutral-100">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium hover:bg-neutral-200">
              <ThumbsUp size={18} />
              {video.likes}
            </button>
            <div className="h-6 w-px bg-neutral-300" />
            <button
              aria-label="Dislike"
              className="px-3 py-2 hover:bg-neutral-200"
            >
              <ThumbsDown size={18} />
            </button>
          </div>
          <button className="flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-2 text-sm font-medium hover:bg-neutral-200">
            <Share2 size={18} />
            <span className="hidden sm:inline">Share</span>
          </button>
          <button className="hidden items-center gap-2 rounded-full bg-neutral-100 px-3 py-2 text-sm font-medium hover:bg-neutral-200 sm:flex">
            <Download size={18} />
            Download
          </button>
          <button
            aria-label="More"
            className="flex items-center justify-center rounded-full bg-neutral-100 p-2 hover:bg-neutral-200"
          >
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      <button
        onClick={() => setExpanded((e) => !e)}
        className="rounded-xl bg-neutral-100 p-3 text-left text-sm hover:bg-neutral-200"
      >
        <p className="font-medium">
          {video.views} &middot; {video.timeAgo}
        </p>
        <p className={expanded ? "mt-1" : "mt-1 line-clamp-2"}>
          {video.description}
        </p>
        <span className="mt-1 inline-block text-xs font-medium text-neutral-600">
          {expanded ? "Show less" : "Show more"}
        </span>
      </button>
    </div>
  );
}
