"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  TrendingUp, 
  Camera, 
  Trophy, 
  Users, 
  Eye, 
  Heart,
  ChevronRight,
  Plus,
  Calendar,
  Star,
  ArrowUpRight,
  Image
} from "lucide-react";
import { Layout, PageHeader } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { StatCard, Badge, Tabs } from "@/components/ui/Modal";
import { PhotoCard } from "@/components/ui/Card";
import { useAuth } from "@/context/AuthContext";
import { mockPhotos, mockChallenges, mockLeaderboard } from "@/data/mockData";

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("recent");
  const [activeTimeRange, setActiveTimeRange] = useState("week");

  const stats = [
    { label: "Total Photos", value: user?.photos || 0, icon: <Camera size={24} />, change: "+12%", changeType: "positive" as const },
    { label: "Total Views", value: "12.5K", icon: <Eye size={24} />, change: "+8%", changeType: "positive" as const },
    { label: "Total Likes", value: "2.4K", icon: <Heart size={24} />, change: "+15%", changeType: "positive" as const },
    { label: "Challenges Won", value: "3", icon: <Trophy size={24} />, change: "+1", changeType: "positive" as const },
  ];

  const tabs = [
    { id: "recent", label: "Recent Activity", count: 24 },
    { id: "popular", label: "Popular", count: 18 },
    { id: "following", label: "Following", count: 12 },
  ];

  const timeRanges = [
    { id: "week", label: "This Week" },
    { id: "month", label: "This Month" },
    { id: "year", label: "This Year" },
  ];

  return (
    <Layout>
      <Navbar 
        title="Dashboard"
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
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-lime-500/10 to-emerald-500/10 rounded-2xl p-8 mb-8 border border-lime-500/20">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome back, {user?.name?.split(" ")[0]}! 👋
              </h2>
              <p className="text-neutral-400">
                You have <span className="text-lime-500 font-semibold">3 new notifications</span> and <span className="text-lime-500 font-semibold">2 challenges</span> waiting for you.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-neutral-800 rounded-xl px-6 py-4 text-center">
                <p className="text-2xl font-bold text-lime-500">{user?.points || 0}</p>
                <p className="text-sm text-neutral-500">Total Points</p>
              </div>
              <div className="bg-neutral-800 rounded-xl px-6 py-4 text-center">
                <p className="text-2xl font-bold text-white">#{mockLeaderboard.findIndex(l => l.name === user?.name) + 1 || 12}</p>
                <p className="text-sm text-neutral-500">Rank</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Link
            href="/feed"
            className="flex items-center gap-4 bg-neutral-800 hover:bg-neutral-700 rounded-xl p-4 transition-colors group"
          >
            <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <Image size={24} />
            </div>
            <div>
              <p className="text-white font-medium">Browse Feed</p>
              <p className="text-neutral-500 text-sm">Discover photos</p>
            </div>
            <ChevronRight size={20} className="ml-auto text-neutral-500" />
          </Link>
          <Link
            href="/challenges"
            className="flex items-center gap-4 bg-neutral-800 hover:bg-neutral-700 rounded-xl p-4 transition-colors group"
          >
            <div className="p-3 bg-lime-500/10 text-lime-500 rounded-lg group-hover:bg-lime-500 group-hover:text-neutral-900 transition-colors">
              <Trophy size={24} />
            </div>
            <div>
              <p className="text-white font-medium">View Challenges</p>
              <p className="text-neutral-500 text-sm">Compete & win</p>
            </div>
            <ChevronRight size={20} className="ml-auto text-neutral-500" />
          </Link>
          <Link
            href="/live-events"
            className="flex items-center gap-4 bg-neutral-800 hover:bg-neutral-700 rounded-xl p-4 transition-colors group"
          >
            <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg group-hover:bg-purple-500 group-hover:text-white transition-colors">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-white font-medium">Upcoming Events</p>
              <p className="text-neutral-500 text-sm">Join meetups</p>
            </div>
            <ChevronRight size={20} className="ml-auto text-neutral-500" />
          </Link>
          <Link
            href="/leaderboards"
            className="flex items-center gap-4 bg-neutral-800 hover:bg-neutral-700 rounded-xl p-4 transition-colors group"
          >
            <div className="p-3 bg-orange-500/10 text-orange-500 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition-colors">
              <Star size={24} />
            </div>
            <div>
              <p className="text-white font-medium">Leaderboard</p>
              <p className="text-neutral-500 text-sm">Your rank</p>
            </div>
            <ChevronRight size={20} className="ml-auto text-neutral-500" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Activity Feed */}
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Activity Feed</h3>
                <div className="flex gap-2">
                  {timeRanges.map((range) => (
                    <button
                      key={range.id}
                      onClick={() => setActiveTimeRange(range.id)}
                      className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                        activeTimeRange === range.id
                          ? "bg-lime-500 text-neutral-900"
                          : "text-neutral-400 hover:bg-neutral-800"
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
              <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                {mockPhotos.slice(0, 4).map((photo) => (
                  <PhotoCard key={photo.id} {...photo} />
                ))}
              </div>
            </div>

            {/* Active Challenges */}
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Active Challenges</h3>
                <Link href="/challenges" className="text-lime-500 hover:text-lime-400 text-sm font-medium flex items-center gap-1">
                  View All
                  <ChevronRight size={16} />
                </Link>
              </div>
              <div className="space-y-4">
                {mockChallenges.filter(c => c.status === "active").slice(0, 3).map((challenge) => (
                  <Link
                    key={challenge.id}
                    href={`/challenges/${challenge.id}`}
                    className="flex items-center gap-4 p-4 bg-neutral-800 rounded-xl hover:bg-neutral-700 transition-colors group"
                  >
                    <img
                      src={challenge.coverImage}
                      alt={challenge.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium mb-1">{challenge.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-neutral-500">
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          {challenge.participants.toLocaleString()}
                        </span>
                        <Badge variant="lime">{challenge.category}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lime-500 font-semibold">{challenge.prize}</p>
                      <p className="text-neutral-500 text-sm">Prize</p>
                    </div>
                    <ArrowUpRight size={20} className="text-neutral-500 group-hover:text-lime-500 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leaderboard Preview */}
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Top Photographers</h3>
                <Link href="/leaderboards" className="text-lime-500 hover:text-lime-400 text-sm font-medium">
                  Full Board
                </Link>
              </div>
              <div className="space-y-4">
                {mockLeaderboard.slice(0, 5).map((leader, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold ${
                      index < 3 ? "bg-lime-500 text-neutral-900" : "bg-neutral-700 text-neutral-300"
                    }`}>
                      {leader.rank}
                    </span>
                    <img
                      src={leader.avatar}
                      alt={leader.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{leader.name}</p>
                      <p className="text-neutral-500 text-sm">{leader.points.toLocaleString()} pts</p>
                    </div>
                    <Badge variant="lime">{leader.badges}</Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Upcoming Events</h3>
                <Link href="/live-events" className="text-lime-500 hover:text-lime-400 text-sm font-medium">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-neutral-800 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-500/20 text-purple-500 rounded-lg flex items-center justify-center">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p className="text-white font-medium">Weekly Photo Walk</p>
                      <p className="text-neutral-500 text-sm">Jun 8, 6:00 PM</p>
                    </div>
                  </div>
                  <p className="text-neutral-400 text-sm">45 photographers attending</p>
                </div>
                <div className="p-4 bg-neutral-800 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-500/20 text-blue-500 rounded-lg flex items-center justify-center">
                      <Star size={20} />
                    </div>
                    <div>
                      <p className="text-white font-medium">Night Photography Class</p>
                      <p className="text-neutral-500 text-sm">Jun 12, 8:00 PM</p>
                    </div>
                  </div>
                  <p className="text-neutral-400 text-sm">156 attending (Virtual)</p>
                </div>
              </div>
            </div>

            {/* Your Stats */}
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
              <h3 className="text-lg font-semibold text-white mb-6">Your Performance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Photos This Week</span>
                  <span className="text-white font-medium">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Likes Received</span>
                  <span className="text-white font-medium">248</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Comments</span>
                  <span className="text-white font-medium">56</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Challenges Entered</span>
                  <span className="text-white font-medium">5</span>
                </div>
                <div className="pt-4 border-t border-neutral-800">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-400">Win Rate</span>
                    <span className="text-lime-500 font-medium">60%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}