import Image from "next/image";
import Link from "next/link";
import { Video } from "@/types";

export default function RelatedVideoCard({ video }: { video: Video }) {
  return (
    <Link href={`/watch/${video.id}`} className="flex gap-2">
      <div className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-lg bg-neutral-200 sm:w-44 lg:w-40">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          sizes="160px"
          className="object-cover"
        />
        <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-[10px] font-medium text-white">
          {video.duration}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="line-clamp-2 text-sm font-medium leading-snug">
          {video.title}
        </h4>
        <p className="mt-1 truncate text-xs text-neutral-600">
          {video.channel.name}
        </p>
        <p className="text-xs text-neutral-600">
          {video.views} &middot; {video.timeAgo}
        </p>
      </div>
    </Link>
  );
}
