"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { Bell } from "lucide-react";

interface HeaderProps {
    name: string;
    className?: string;
}

export default function Header({ name, className }: HeaderProps) {
    return (
        <header
            className={cn(
                "sticky top-0 z-10 h-16 w-full border-b border-gray-200 bg-white",
                "flex items-center justify-between px-6",
                className
            )}
        >
            <div className="flex items-center">
                <h2 className="text-xl font-semibold text-gray-900">
                    {name}
                </h2>
            </div>

            <div className="flex items-center gap-4">
                {/* Notification Bell */}
                <button
                    className="relative rounded-md p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
                    aria-label="Notifications"
                >
                    <Bell size={20} />
                    {/* Notification Badge (optional) */}
                    <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                    </span>
                </button>
            </div>
        </header>
    );
}