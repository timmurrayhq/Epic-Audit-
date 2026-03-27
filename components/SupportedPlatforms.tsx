"use client";

import { Search, Monitor, Youtube, Facebook, Instagram, Users, Camera, Music } from "lucide-react";
import { PLATFORMS } from "@/lib/config";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  Monitor,
  Youtube,
  Facebook,
  Instagram,
  Users,
  Camera,
  Music,
};

export default function SupportedPlatforms() {
  return (
    <section id="platforms" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Supported Platforms</h2>
          <p className="mt-3 text-gray-600 max-w-xl mx-auto">
            Run campaigns across all major advertising platforms, managed by our expert team.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {PLATFORMS.map((platform) => {
            const Icon = ICON_MAP[platform.icon] || Search;
            return (
              <div
                key={platform.id}
                className="flex flex-col items-center gap-3 p-5 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all"
              >
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-gray-700" />
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">{platform.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
