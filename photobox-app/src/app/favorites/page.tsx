"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Search, Grid, LayoutList, Trash2, Download, Share2, X } from "lucide-react";
import { Layout, EmptyState } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { PhotoCard } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Modal";
import { mockPhotos } from "@/data/mockData";
import { useApp } from "@/context/AppContext";

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useApp();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);

  const tabs = [
    { id: "all", label: "All Favorites", count: favorites.length },
    { id: "collections", label: "Collections", count: 3 },
  ];

  const favoritePhotos = mockPhotos.filter((photo) => favorites.includes(photo.id));

  const filteredPhotos = favoritePhotos.filter((photo) =>
    photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    photo.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelectPhoto = (id: string) => {
    setSelectedPhotos((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selectedPhotos.length === filteredPhotos.length) {
      setSelectedPhotos([]);
    } else {
      setSelectedPhotos(filteredPhotos.map((p) => p.id));
    }
  };

  const removeSelected = () => {
    selectedPhotos.forEach((id) => toggleFavorite(id));
    setSelectedPhotos([]);
  };

  return (
    <Layout>
      <Navbar title="Favorites" />

      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Your Favorites</h1>
            <p className="text-neutral-400">
              {favorites.length} photo{favorites.length !== 1 ? "s" : ""} saved
            </p>
          </div>
        </div>

        {/* Actions Bar */}
        {favoritePhotos.length > 0 && (
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search favorites..."
                className="w-full pl-12 pr-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-neutral-800 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded ${viewMode === "grid" ? "bg-lime-500 text-neutral-900" : "text-neutral-400 hover:text-white"}`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded ${viewMode === "list" ? "bg-lime-500 text-neutral-900" : "text-neutral-400 hover:text-white"}`}
                >
                  <LayoutList size={20} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Bulk Actions */}
        {selectedPhotos.length > 0 && (
          <div className="bg-lime-500/10 border border-lime-500/20 rounded-xl p-4 mb-6 flex items-center justify-between">
            <span className="text-white">
              {selectedPhotos.length} photo{selectedPhotos.length !== 1 ? "s" : ""} selected
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={selectAll}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors"
              >
                {selectedPhotos.length === filteredPhotos.length ? "Deselect All" : "Select All"}
              </button>
              <button
                onClick={() => {/* download logic */}}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                <Download size={18} />
                Download
              </button>
              <button
                onClick={() => {/* share logic */}}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                <Share2 size={18} />
                Share
              </button>
              <button
                onClick={removeSelected}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-500 rounded-lg transition-colors flex items-center gap-2"
              >
                <Trash2 size={18} />
                Remove
              </button>
            </div>
          </div>
        )}

        {/* Favorites Grid */}
        {filteredPhotos.length > 0 ? (
          <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
            {filteredPhotos.map((photo) => (
              <div key={photo.id} className="relative">
                {selectedPhotos.length > 0 && (
                  <button
                    onClick={() => toggleSelectPhoto(photo.id)}
                    className={`absolute top-4 left-4 z-10 w-6 h-6 rounded border-2 transition-colors flex items-center justify-center ${
                      selectedPhotos.includes(photo.id)
                        ? "bg-lime-500 border-lime-500"
                        : "bg-black/50 border-white/50"
                    }`}
                  >
                    {selectedPhotos.includes(photo.id) && (
                      <svg className="w-4 h-4 text-neutral-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                )}
                <PhotoCard {...photo} />
                <button
                  onClick={() => toggleFavorite(photo.id)}
                  className="absolute top-8 right-4 z-10 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors"
                >
                  <Heart size={16} fill="currentColor" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Heart size={32} />}
            title={searchQuery ? "No favorites found" : "No favorites yet"}
            description={
              searchQuery
                ? "Try adjusting your search query"
                : "Start exploring and save photos you love by clicking the heart icon"
            }
            action={
              !searchQuery && (
                <Link
                  href="/feed"
                  className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium px-5 py-2 rounded-lg transition-colors"
                >
                  Explore Photos
                </Link>
              )
            }
          />
        )}
      </div>
    </Layout>
  );
}