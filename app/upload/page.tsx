"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import FileUpload from "@/app/components/FileUpload";
import { UploadResponse } from "@imagekit/next";
import { useRouter } from "next/navigation";
import { useNotification } from "@/app/components/Notification";

interface VideoFormData {
    title: string;
    description: string;
    videoUrl: string;
    thumbnailUrl: string;
}

export default function UploadPage() {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<VideoFormData>();

    const [loading, setLoading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const router = useRouter();
    const { showNotification } = useNotification();

    const handleUploadSuccess = (response: UploadResponse) => {
        if (!response.url) {
            showNotification("Failed to get video URL", "error");
            return;
        }
        setValue("videoUrl", response.url);
        setValue("thumbnailUrl", response.thumbnailUrl || response.url); // Fallback to video URL if no thumbnail
        showNotification("Video uploaded successfully!", "success");
    };

    const handleUploadProgress = (progress: number) => {
        setUploadProgress(progress);
    };

    const onSubmit = async (data: VideoFormData) => {
        if (!data.videoUrl) {
            showNotification("Please upload a video first", "error");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/videos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                throw new Error("Failed to publish video");
            }

            showNotification("Reel published successfully!", "success");
            router.push("/");
        } catch (error) {
            console.error(error);
            showNotification("Failed to publish video", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <h1 className="text-3xl font-bold mb-8">Upload Reel</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Title</span>
                    </label>
                    <input
                        type="text"
                        className={`input input-bordered w-full ${errors.title ? "input-error" : ""}`}
                        {...register("title", { required: "Title is required" })}
                    />
                    {errors.title && (
                        <span className="text-error text-sm mt-1">{errors.title.message}</span>
                    )}
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Description</span>
                    </label>
                    <textarea
                        className={`textarea textarea-bordered h-24 ${errors.description ? "textarea-error" : ""}`}
                        {...register("description", { required: "Description is required" })}
                    />
                    {errors.description && (
                        <span className="text-error text-sm mt-1">{errors.description.message}</span>
                    )}
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Video File</span>
                    </label>
                    <FileUpload
                        fileType="video"
                        onSuccess={handleUploadSuccess}
                        onProgress={handleUploadProgress}
                    />
                    {uploadProgress > 0 && uploadProgress < 100 && (
                        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                            <div className="bg-primary h-2.5 rounded-full" style={{ width: `${uploadProgress}%` }}></div>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    className={`btn btn-primary w-full ${loading ? "loading" : ""}`}
                    disabled={loading || uploadProgress > 0 && uploadProgress < 100}
                >
                    {loading ? "Publishing..." : "Publish Reel"}
                </button>
            </form>
        </div>
    );
}
