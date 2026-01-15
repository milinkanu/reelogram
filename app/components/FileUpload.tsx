"use client";

import { upload } from "@imagekit/next";
import type { UploadResponse } from "@imagekit/next";
import { useState } from "react";
import { Loader2 } from "lucide-react";

interface FileUploadProps {
    onSuccess: (res: UploadResponse) => void;
    onProgress?: (progress: number) => void;
    fileType?: "image" | "video";
}

export default function FileUpload({
    onSuccess,
    onProgress,
    fileType = "image",
}: FileUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Validation
        if (fileType === "video") {
            if (!file.type.startsWith("video/")) {
                setError("Please upload a valid video file");
                return;
            }
            if (file.size > 100 * 1024 * 1024) {
                setError("Video size must be less than 100MB");
                return;
            }
        } else {
            const validTypes = ["image/jpeg", "image/png", "image/webp"];
            if (!validTypes.includes(file.type)) {
                setError("Please upload a valid image file (JPEG, PNG, or WebP)");
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                setError("File size must be less than 5MB");
                return;
            }
        }

        setUploading(true);
        setError(null);

        try {
            // Get auth parameters
            const response = await fetch("/api/imagekit-auth");

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to get auth parameters");
            }
            const { signature, token, expire } = await response.json();

            // Upload file
            const uploadResponse = await upload({
                file,
                fileName: file.name,
                publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY!,
                signature,
                token,
                expire,
                folder: fileType === "video" ? "/videos" : "/images",
                useUniqueFileName: true,
                onProgress: (evt) => {
                    if (evt.lengthComputable && onProgress) {
                        const percentComplete = (evt.loaded / evt.total) * 100;
                        onProgress(Math.round(percentComplete));
                    }
                }
            });

            onSuccess(uploadResponse);
        } catch (err: any) {
            console.error("Upload error:", err);
            setError(err.message || "Upload failed");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="space-y-2">
            <input
                type="file"
                accept={fileType === "video" ? "video/*" : "image/*"}
                onChange={handleUpload}
                className="file-input file-input-bordered w-full"
                disabled={uploading}
            />

            {uploading && (
                <div className="flex items-center gap-2 text-sm text-primary">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Uploading...</span>
                </div>
            )}

            {error && <div className="text-error text-sm">{error}</div>}
        </div>
    );
}