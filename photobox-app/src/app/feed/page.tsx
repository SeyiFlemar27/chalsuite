"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Filter, Grid, LayoutList, SlidersHorizontal, X } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { PhotoCard } from "@/components/ui/Card";
import { Tabs, Badge, Input } from "@/components/ui/Modal";
import { mockPhotos, mockChallenges } from "@/data/mockData";

export default function FeedPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeTab, setActiveTab] = useState("discover");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("recent");

  const tabs = [
    { id: "discover", label: "Discover", count: 156 },
    { id: "following", label: "Following", count: 42 },
    { id: "trending", label: "Trending", count: 89 },
  ];

  const categories = ["All", "Nature", "Portrait", "Urban", "Wildlife", "Architecture", "Street", "Macro"];

  const filteredPhotos = mockPhotos.filter((photo) => {
    const matchesSearch = photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photo.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photo.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (selectedCategories.length === 0) return matchesSearch;
    return matchesSearch && photo.tags.some(tag => selectedCategories.includes(tag));
  });

  const toggleCategory = (category: string) => {
    if (category === "All") {
      setSelectedCategories([]);
    } else {
      setSelectedCategories((prev) =>
        prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
      );
    }
  };

  return (
    <Layout>
      <Navbar title="Feed" />

      <div className="p-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Explore Photos</h1>
            <p className="text-neutral-400">Discover amazing photography from around the world</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/upload"
              className="bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium px-5 py-2 rounded-lg transition-colors"
            >
              Upload Photo
            </Link>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-neutral-900 rounded-xl p-4 mb-6 border border-neutral-800">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search photos, photographers, or tags..."
                className="w-full pl-12 pr-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-colors ${
                  showFilters ? "bg-lime-500 text-neutral-900" : "bg-neutral-800 text-white hover:bg-neutral-700"
                }`}
              >
                <Filter size={20} />
                <span>Filters</span>
              </button>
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

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-neutral-800">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm text-neutral-400 mb-2">Category</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="popular">Most Popular</option>
                    <option value="liked">Most Liked</option>
                    <option value="viewed">Most Viewed</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-sm text-neutral-400 mb-2">Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => toggleCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                          selectedCategories.includes(cat) || (cat === "All" && selectedCategories.length === 0)
                            ? "bg-lime-500 text-neutral-900"
                            : "bg-neutral-800 text-neutral-400 hover:text-white"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              {selectedCategories.length > 0 && (
                <button
                  onClick={() => setSelectedCategories([])}
                  className="mt-4 text-sm text-lime-500 hover:text-lime-400 flex items-center gap-1"
                >
                  <X size={14} />
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Photo Grid */}
        {filteredPhotos.length > 0 ? (
          <div className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-4"
          }>
            {filteredPhotos.map((photo) => (
              <PhotoCard key={photo.id} {...photo} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-neutral-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No photos found</h3>
            <p className="text-neutral-400">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </Layout>
  );
}