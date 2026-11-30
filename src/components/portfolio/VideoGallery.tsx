import type { PortfolioVideo } from "@/lib/portfolio-videos";

type VideoGalleryProps = {
  videos: readonly PortfolioVideo[];
  format: "portrait" | "landscape";
};

export function VideoGallery({ videos, format }: VideoGalleryProps) {
  const gridClasses =
    format === "portrait"
      ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      : "grid grid-cols-1 gap-6 md:grid-cols-2";
  const aspectClass = format === "portrait" ? "aspect-[9/16]" : "aspect-video";

  return (
    <div className={gridClasses}>
      {videos.map((video) => (
        <figure
          key={video.title}
          className="overflow-hidden rounded-md border border-border bg-card"
        >
          <div className={`w-full ${aspectClass} bg-secondary`}>
            {video.driveFileId ? (
              <iframe
                src={`https://drive.google.com/file/d/${encodeURIComponent(video.driveFileId)}/preview`}
                allow="encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                loading="lazy"
                title={video.title}
                className="h-full w-full border-0"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Google Drive ID needed
                </span>
                <p className="max-w-[18rem] text-sm text-muted-foreground">
                  Add this sample’s Drive file ID to display its video.
                </p>
              </div>
            )}
          </div>
          <figcaption className="p-4 font-semibold">{video.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}