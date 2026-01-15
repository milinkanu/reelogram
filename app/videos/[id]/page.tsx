import { IVideo } from "@/models/Video";
import Video from "@/models/Video";
import { connectToDB } from "@/lib/db";
import { notFound } from "next/navigation";
import { Video as IKVideo } from "@imagekit/next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

async function getVideo(id: string): Promise<IVideo | null> {
    try {
        await connectToDB();
        const video = await Video.findById(id).lean();
        return video ? JSON.parse(JSON.stringify(video)) : null;
    } catch (error) {
        console.error("Failed to fetch video:", error);
        return null;
    }
}

export default async function VideoPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const video = await getVideo(id);

    if (!video) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <Link
                href="/"
                className="btn btn-ghost mb-4 gap-2 pl-0 hover:bg-transparent"
            >
                <ChevronLeft className="w-5 h-5" />
                Back to Feed
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative aspect-9/16 bg-black rounded-lg overflow-hidden shadow-xl">
                    <IKVideo
                        src={video.videoUrl}
                        transformation={[{
                            height: "1920",
                            width: "1080"
                        }]}
                        controls={true}
                        className="w-full h-full object-contain"
                    />
                </div>

                <div className="space-y-4">
                    <h1 className="text-3xl font-bold">{video.title}</h1>

                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-sm text-base-content/70">
                            <span>Uploaded {new Date(video.createdAt!).toLocaleDateString()}</span>
                        </div>
                    </div>

                    <div className="divider"></div>

                    <div>
                        <h3 className="text-lg font-semibold mb-2">Description</h3>
                        <p className="text-base-content/80 whitespace-pre-wrap leading-relaxed">
                            {video.description}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
