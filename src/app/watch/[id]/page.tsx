import { notFound } from "next/navigation";
import { getVideoById, getRelatedVideos, getComments } from "@/data/videos";
import VideoPlayer from "@/components/VideoPlayer";
import VideoInfo from "@/components/VideoInfo";
import CommentsSection from "@/components/CommentsSection";
import RelatedVideoCard from "@/components/RelatedVideoCard";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const video = getVideoById(id);
  if (!video) notFound();

  const related = getRelatedVideos(id);
  const comments = getComments(id);

  return (
    <div className="mx-auto flex max-w-[1750px] flex-col gap-6 px-0 py-0 sm:px-4 sm:py-4 lg:flex-row">
      <div className="min-w-0 flex-1 lg:max-w-[calc(100%-410px)]">
        <VideoPlayer thumbnail={video.thumbnail} title={video.title} />
        <div className="px-3 sm:px-0">
          <VideoInfo video={video} />
          <div className="border-t border-neutral-200">
            <CommentsSection comments={comments} />
          </div>
        </div>
      </div>

      <aside className="flex w-full shrink-0 flex-col gap-3 px-3 sm:px-0 lg:w-[402px]">
        {related.map((v) => (
          <RelatedVideoCard key={v.id} video={v} />
        ))}
      </aside>
    </div>
  );
}
