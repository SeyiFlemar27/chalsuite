"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Calendar, Users, Trophy, Clock, Search, Filter, ChevronRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { ChallengeCard } from "@/components/ui/Card";
import { Tabs, Badge } from "@/components/ui/Modal";
import { mockChallenges } from "@/data/mockData";

export default function ChallengesPage() {
  const [activeTab, setActiveTab] = useState("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const tabs = [
    { id: "active", label: "Active", count: mockChallenges.filter(c => c.status === "active").length },
    { id: "upcoming", label: "Upcoming", count: mockChallenges.filter(c => c.status === "upcoming").length },
    { id: "ended", label: "Ended", count: mockChallenges.filter(c => c.status === "ended").length },
  ];

  const categories = [
    { id: "all", label: "All Categories" },
    { id: "nature", label: "Nature" },
    { id: "portrait", label: "Portrait" },
    { id: "urban", label: "Urban" },
    { id: "wildlife", label: "Wildlife" },
    { id: "macro", label: "Macro" },
    { id: "abstract", label: "Abstract" },
  ];

  const filteredChallenges = mockChallenges.filter((challenge) => {
    const matchesStatus = activeTab === "all" || challenge.status === activeTab;
    const matchesCategory = selectedCategory === "all" || challenge.category.toLowerCase() === selectedCategory;
    const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      <Navbar
        title="Challenges"
        actions={
          <Link
            href="/challenges/create"
            className="flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Create Challenge</span>
          </Link>
        }
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Photography Challenges</h1>
            <p className="text-neutral-400">Compete with photographers worldwide and win amazing prizes</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-neutral-800 rounded-lg px-4 py-2">
              <Trophy size={20} className="text-lime-500" />
              <div>
                <p className="text-sm text-neutral-500">Total Prizes</p>
                <p className="text-white font-semibold">$25,000+</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-lime-500/10 text-lime-500 rounded-lg">
                <Trophy size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{mockChallenges.filter(c => c.status === "active").length}</p>
                <p className="text-sm text-neutral-500">Active Challenges</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                <Users size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">3,702</p>
                <p className="text-sm text-neutral-500">Total Participants</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 text-purple-500 rounded-lg">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">18</p>
                <p className="text-sm text-neutral-500">Ending Soon</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500/10 text-orange-500 rounded-lg">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">156</p>
                <p className="text-sm text-neutral-500">This Month</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-neutral-900 rounded-xl p-4 mb-6 border border-neutral-800">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search challenges..."
                className="w-full pl-12 pr-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={20} className="text-neutral-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Challenge Grid */}
        {filteredChallenges.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChallenges.map((challenge) => (
              <ChallengeCard key={challenge.id} {...challenge} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-neutral-900 rounded-xl border border-neutral-800">
            <Trophy size={48} className="mx-auto text-neutral-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No challenges found</h3>
            <p className="text-neutral-400 mb-6">Try adjusting your filters or check back later</p>
            <Link
              href="/challenges/create"
              className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium px-5 py-2 rounded-lg transition-colors"
            >
              <Plus size={18} />
              Create New Challenge
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}