import CategoryChips from "@/components/CategoryChips";
import VideoGrid from "@/components/VideoGrid";
import { videos } from "@/data/videos";

export default function Home() {
  return (
    <div>
      <CategoryChips />
      <div className="p-3 sm:p-4">
        <VideoGrid videos={videos} />
      </div>
    </div>
  );
}
