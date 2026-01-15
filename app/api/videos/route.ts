import { NextRequest, NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";
import Video, { IVideo } from "@/models/Video";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
    try {
        await connectToDB();
        const videos = await Video.find({}).sort({ createdAt: -1 }).lean();

        if (!videos || videos.length === 0) {
            return NextResponse.json([], { status: 200 });
        }

        return NextResponse.json(videos);
    } catch (error) {
        console.error("Fetch videos error:", error);
        return NextResponse.json({ error: "Failed to fetch videos" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectToDB();
        const body: IVideo = await request.json();

        if (!body.title || !body.videoUrl || !body.thumbnailUrl || !body.description) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            )
        }

        const newVideo = await Video.create(body);
        return NextResponse.json(newVideo, { status: 201 });
    } catch (error) {
        console.error("Create video error:", error);
        return NextResponse.json({ error: "Failed to create video" }, { status: 500 });
    }
}
