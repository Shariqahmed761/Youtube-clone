import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { Video } from "@/types";

export default function VideoCard({ video }: { video: Video }) {
  return (
    <Link href={`/watch/${video.id}`} className="group flex flex-col gap-2">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-200">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-xs font-medium text-white">
          {video.duration}
        </span>
      </div>
      <div className="flex gap-3">
        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-200 sm:h-10 sm:w-10">
          <Image
            src={video.channel.avatar}
            alt={video.channel.name}
            fill
            sizes="40px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-sm font-medium leading-snug text-neutral-900 sm:text-[15px]">
            {video.title}
          </h3>
          <div className="mt-1 flex items-center gap-1 text-xs text-neutral-600 sm:text-sm">
            <span className="truncate">{video.channel.name}</span>
            {video.channel.verified && (
              <BadgeCheck size={13} className="shrink-0 text-neutral-500" />
            )}
          </div>
          <p className="text-xs text-neutral-600 sm:text-sm">
            {video.views} &middot; {video.timeAgo}
          </p>
        </div>
      </div>
    </Link>
  );
}
