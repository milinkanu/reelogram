import { NextRequest, NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";
import Video from "@/models/Video";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectToDB();
        const { id } = await params;
        const video = await Video.findById(id).lean();

        if (!video) {
            return NextResponse.json({ error: "Video not found" }, { status: 404 });
        }

        return NextResponse.json(video);
    } catch (error) {
        console.error("Fetch video error:", error);
        return NextResponse.json({ error: "Failed to fetch video" }, { status: 500 });
    }
}
