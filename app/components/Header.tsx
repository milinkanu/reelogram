"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Home, User } from "lucide-react";
import { useNotification } from "./Notification";

export default function Header() {
  const { data: session } = useSession();
  const { showNotification } = useNotification();

  const handleSignOut = async () => {
    try {
      await signOut();
      showNotification("Signed out successfully", "success");
    } catch {
      showNotification("Failed to sign out", "error");
    }
  };

  return (
    <div className="sticky top-0 z-40 w-full backdrop-blur flex-none transition-colors duration-500 lg:z-50 lg:border-b lg:border-base-content/10 bg-base-300/80">
      <div className="max-w-8xl mx-auto">
        <div className="py-4 border-b border-white/5 mx-4 lg:px-8 lg:mx-0 lg:border-0 duration-200 lg:py-4">
          <div className="relative flex items-center justify-between">
            <Link
              href="/"
              className="btn btn-ghost text-xl gap-2 normal-case font-bold px-0 hover:bg-transparent"
              prefetch={true}
              onClick={() => showNotification("Welcome to Reelogram", "info")}
            >
              <Home className="w-6 h-6 text-primary" />
              <span>Reelogram</span>
            </Link>

            <div className="flex items-center gap-4">
              {session ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium hidden md:block">
                    {session.user?.email?.split("@")[0]}
                  </span>
                  <Link
                    href="/upload"
                    className="btn btn-ghost btn-sm"
                    onClick={() => showNotification("Welcome to Admin Dashboard", "info")}
                  >
                    Upload
                  </Link>
                  <button onClick={handleSignOut} className="btn btn-error btn-outline btn-sm">
                    Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="btn btn-primary btn-sm px-6"
                  onClick={() => showNotification("Please sign in to continue", "info")}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}