import type { IVideo } from "@/models/Video";
import VideoComponent from "@/app/components/VideoComponent";

interface VideoFeedProps {
    videos: IVideo[];
}

export default function VideoFeed({ videos }: VideoFeedProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {videos.map((video) => (
                <VideoComponent key={video._id?.toString()} video={video} />
            ))}

            {videos.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
                    <div className="bg-base-200 p-6 rounded-full mb-4">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-12 w-12 text-base-content/50"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">No videos yet</h3>
                    <p className="text-base-content/70 max-w-md mx-auto">
                        Be the first to share a reel! Upload your video to get started.
                    </p>
                </div>
            )}
        </div>
    );
}
