"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Trophy, Medal, Users, TrendingUp, Flame, Star, Crown, ArrowUp, ArrowDown } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { Tabs, Badge } from "@/components/ui/Modal";
import { mockLeaderboard } from "@/data/mockData";
import { useAuth } from "@/context/AuthContext";

export default function LeaderboardsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("global");
  const [timeRange, setTimeRange] = useState("month");

  const tabs = [
    { id: "global", label: "Global", count: undefined },
    { id: "weekly", label: "Weekly", count: undefined },
    { id: "monthly", label: "Monthly", count: undefined },
  ];

  const timeRanges = [
    { id: "week", label: "This Week" },
    { id: "month", label: "This Month" },
    { id: "year", label: "This Year" },
    { id: "all", label: "All Time" },
  ];

  return (
    <Layout>
      <Navbar title="Leaderboards" />

      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Photography Leaderboard</h1>
            <p className="text-neutral-400">See how you rank against photographers worldwide</p>
          </div>
          <div className="flex items-center gap-2 bg-neutral-800 rounded-lg p-1">
            {timeRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => setTimeRange(range.id)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  timeRange === range.id
                    ? "bg-lime-500 text-neutral-900"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="bg-neutral-900 rounded-2xl p-8 mb-8 border border-neutral-800">
          <div className="flex items-end justify-center gap-4">
            {/* 2nd Place */}
            <div className="text-center">
              <div className="relative mb-4">
                <img
                  src={mockLeaderboard[1].avatar}
                  alt={mockLeaderboard[1].name}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-neutral-600"
                />
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-neutral-400 rounded-full flex items-center justify-center">
                  <Medal size={20} className="text-neutral-900" />
                </div>
              </div>
              <h3 className="text-white font-semibold mb-1">{mockLeaderboard[1].name}</h3>
              <p className="text-neutral-500 text-sm mb-2">@{mockLeaderboard[1].name.toLowerCase().replace(" ", "")}</p>
              <p className="text-2xl font-bold text-neutral-400">{mockLeaderboard[1].points.toLocaleString()}</p>
              <p className="text-xs text-neutral-500">points</p>
              <div className="mt-2 bg-neutral-800 rounded-full px-3 py-1 inline-flex items-center gap-1">
                <Trophy size={12} className="text-neutral-400" />
                <span className="text-neutral-400 text-xs">Rank #2</span>
              </div>
              <div className="h-32 w-20 bg-neutral-800 rounded-t-lg mt-4 flex items-center justify-center">
                <span className="text-neutral-500 text-sm">2nd</span>
              </div>
            </div>

            {/* 1st Place */}
            <div className="text-center">
              <div className="relative mb-4">
                <img
                  src={mockLeaderboard[0].avatar}
                  alt={mockLeaderboard[0].name}
                  className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-lime-500"
                />
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-10 bg-lime-500 rounded-full flex items-center justify-center">
                  <Crown size={24} className="text-neutral-900" />
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-1">{mockLeaderboard[0].name}</h3>
              <p className="text-neutral-500 text-sm mb-2">@{mockLeaderboard[0].name.toLowerCase().replace(" ", "")}</p>
              <p className="text-3xl font-bold text-lime-500">{mockLeaderboard[0].points.toLocaleString()}</p>
              <p className="text-xs text-neutral-500">points</p>
              <div className="mt-2 bg-lime-500/20 rounded-full px-3 py-1 inline-flex items-center gap-1">
                <Trophy size={12} className="text-lime-500" />
                <span className="text-lime-500 text-xs">Champion</span>
              </div>
              <div className="h-40 w-24 bg-gradient-to-t from-lime-500/20 to-lime-500/5 rounded-t-lg mt-4 flex items-center justify-center">
                <span className="text-lime-500 text-sm font-medium">1st</span>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="text-center">
              <div className="relative mb-4">
                <img
                  src={mockLeaderboard[2].avatar}
                  alt={mockLeaderboard[2].name}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-orange-600"
                />
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <Medal size={20} className="text-white" />
                </div>
              </div>
              <h3 className="text-white font-semibold mb-1">{mockLeaderboard[2].name}</h3>
              <p className="text-neutral-500 text-sm mb-2">@{mockLeaderboard[2].name.toLowerCase().replace(" ", "")}</p>
              <p className="text-2xl font-bold text-orange-600">{mockLeaderboard[2].points.toLocaleString()}</p>
              <p className="text-xs text-neutral-500">points</p>
              <div className="mt-2 bg-orange-600/20 rounded-full px-3 py-1 inline-flex items-center gap-1">
                <Trophy size={12} className="text-orange-600" />
                <span className="text-orange-600 text-xs">Rank #3</span>
              </div>
              <div className="h-24 w-20 bg-neutral-800 rounded-t-lg mt-4 flex items-center justify-center">
                <span className="text-neutral-500 text-sm">3rd</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Leaderboard Table */}
        <div className="bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-neutral-800 text-sm font-medium text-neutral-400">
            <div className="col-span-1">Rank</div>
            <div className="col-span-5">Photographer</div>
            <div className="col-span-3 text-right">Points</div>
            <div className="col-span-2 text-center">Badges</div>
            <div className="col-span-1 text-right">Trend</div>
          </div>
          {mockLeaderboard.map((leader, index) => (
            <div
              key={index}
              className={`grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-neutral-800/50 transition-colors ${
                user?.name === leader.name ? "bg-lime-500/10" : ""
              }`}
            >
              <div className="col-span-1">
                <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
                  index === 0 ? "bg-lime-500 text-neutral-900" :
                  index === 1 ? "bg-neutral-400 text-neutral-900" :
                  index === 2 ? "bg-orange-600 text-white" :
                  "bg-neutral-800 text-neutral-300"
                }`}>
                  {leader.rank}
                </span>
              </div>
              <div className="col-span-5 flex items-center gap-4">
                <img
                  src={leader.avatar}
                  alt={leader.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-medium">{leader.name}</p>
                  <p className="text-neutral-500 text-sm">@{leader.name.toLowerCase().replace(" ", "")}</p>
                </div>
              </div>
              <div className="col-span-3 text-right">
                <span className="text-white font-semibold">{leader.points.toLocaleString()}</span>
                <span className="text-neutral-500 text-sm ml-1">pts</span>
              </div>
              <div className="col-span-2 text-center">
                <div className="inline-flex items-center gap-1 bg-neutral-800 px-3 py-1 rounded-full">
                  <Star size={14} className="text-lime-500" />
                  <span className="text-white text-sm">{leader.badges}</span>
                </div>
              </div>
              <div className="col-span-1 text-right">
                <div className={`inline-flex items-center gap-1 ${
                  index < 3 ? "text-green-500" : "text-neutral-500"
                }`}>
                  <ArrowUp size={14} />
                  <span className="text-sm">{Math.floor(Math.random() * 5) + 1}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Your Position */}
        <div className="mt-6 bg-lime-500/10 border border-lime-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lime-500 rounded-full flex items-center justify-center text-neutral-900 font-bold text-xl">
                #
              </div>
              <div>
                <p className="text-white font-semibold">Your Position</p>
                <p className="text-neutral-400 text-sm">Keep uploading to climb the ranks!</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-lime-500">{user?.points || 2450}</p>
              <p className="text-neutral-500 text-sm">points</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-neutral-400">Next rank: #11</span>
              <span className="text-white">550 points to go</span>
            </div>
            <div className="w-full bg-neutral-800 rounded-full h-2">
              <div className="bg-lime-500 h-2 rounded-full" style={{ width: "78%" }} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}