"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Trophy, Users, Calendar, Clock, ChevronRight, Play, Plus, Medal, Swords } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { Tabs, Badge } from "@/components/ui/Modal";
import { mockTournaments } from "@/data/mockData";

export default function TournamentsPage() {
  const [activeTab, setActiveTab] = useState("active");

  const tabs = [
    { id: "active", label: "Active", count: mockTournaments.filter(t => t.status === "active").length },
    { id: "registration", label: "Open Registration", count: mockTournaments.filter(t => t.status === "registration").length },
    { id: "completed", label: "Completed", count: mockTournaments.filter(t => t.status === "completed").length },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "registration":
        return <Badge variant="lime">Open</Badge>;
      case "active":
        return <Badge variant="success">Live</Badge>;
      case "completed":
        return <Badge variant="default">Finished</Badge>;
      default:
        return null;
    }
  };

  const getBracketIcon = (bracket: string) => {
    switch (bracket) {
      case "single-elimination":
        return "Single Elimination";
      case "round-robin":
        return "Round Robin";
      default:
        return bracket;
    }
  };

  return (
    <Layout>
      <Navbar
        title="Tournaments"
        actions={
          <button className="flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium px-4 py-2 rounded-lg transition-colors">
            <Plus size={18} />
            <span className="hidden sm:inline">Create Tournament</span>
          </button>
        }
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Photography Tournaments</h1>
            <p className="text-neutral-400">Compete in high-stakes tournaments for massive prizes</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-neutral-800 rounded-lg px-4 py-2 flex items-center gap-2">
              <Trophy size={20} className="text-lime-500" />
              <div>
                <p className="text-sm text-neutral-500">Total Prize Pool</p>
                <p className="text-white font-bold">$50,000+</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-lime-500/10 text-lime-500 rounded-xl">
                <Swords size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">12</p>
                <p className="text-sm text-neutral-500">Active Tournaments</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                <Users size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">8,234</p>
                <p className="text-sm text-neutral-500">Participants</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                <Medal size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">45</p>
                <p className="text-sm text-neutral-500">Matches Today</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl">
                <Trophy size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">3</p>
                <p className="text-sm text-neutral-500">Champions This Week</p>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Tournament */}
        <div className="bg-gradient-to-r from-lime-500/10 to-emerald-500/10 rounded-2xl p-8 mb-8 border border-lime-500/20">
          <div className="flex flex-col lg:flex-row items-start gap-8">
            <div className="flex-1">
              <Badge variant="lime" size="md">Featured Tournament</Badge>
              <h2 className="text-3xl font-bold text-white mt-4 mb-2">Summer Championship 2026</h2>
              <p className="text-neutral-400 mb-6">
                The ultimate photography showdown. Compete against the best photographers for the grand prize!
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-neutral-800/50 rounded-xl p-4">
                  <p className="text-sm text-neutral-500 mb-1">Prize Pool</p>
                  <p className="text-2xl font-bold text-lime-500">$10,000</p>
                </div>
                <div className="bg-neutral-800/50 rounded-xl p-4">
                  <p className="text-sm text-neutral-500 mb-1">Participants</p>
                  <p className="text-2xl font-bold text-white">234/500</p>
                </div>
                <div className="bg-neutral-800/50 rounded-xl p-4">
                  <p className="text-sm text-neutral-500 mb-1">Format</p>
                  <p className="text-white font-medium">Single Elimination</p>
                </div>
                <div className="bg-neutral-800/50 rounded-xl p-4">
                  <p className="text-sm text-neutral-500 mb-1">Starts In</p>
                  <p className="text-white font-medium">9 days</p>
                </div>
              </div>
              <button className="px-6 py-3 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold rounded-lg transition-colors">
                Register Now - $25 Entry
              </button>
            </div>
            <div className="w-full lg:w-80">
              <div className="bg-neutral-800 rounded-xl p-6">
                <h3 className="text-white font-semibold mb-4">Tournament Bracket</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-neutral-900 rounded-lg">
                    <span className="text-neutral-400 text-sm">Quarter Finals</span>
                    <Badge variant="default">32 spots</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-neutral-900 rounded-lg">
                    <span className="text-neutral-400 text-sm">Semi Finals</span>
                    <Badge variant="default">16 spots</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-neutral-900 rounded-lg">
                    <span className="text-neutral-400 text-sm">Finals</span>
                    <Badge variant="lime">8 spots</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-lime-500/20 rounded-lg border border-lime-500/30">
                    <span className="text-white font-medium">Champion</span>
                    <Trophy size={20} className="text-lime-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Tournament List */}
        <div className="space-y-4">
          {mockTournaments.map((tournament) => (
            <div
              key={tournament.id}
              className="bg-neutral-900 rounded-xl p-6 border border-neutral-800 hover:border-neutral-700 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {getStatusBadge(tournament.status)}
                    <Badge variant="default">{getBracketIcon(tournament.bracket)}</Badge>
                  </div>
                  <h3 className="text-white font-semibold text-xl mb-2">{tournament.title}</h3>
                  <p className="text-neutral-400 text-sm mb-4">{tournament.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(tournament.startDate).toLocaleDateString()} - {new Date(tournament.endDate).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {tournament.participants}/{tournament.maxParticipants} participants
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-lime-500">{tournament.prize}</p>
                    <p className="text-neutral-500 text-sm">Prize</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {tournament.status === "registration" && (
                      <button className="px-5 py-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium rounded-lg transition-colors">
                        Register
                      </button>
                    )}
                    {tournament.status === "active" && (
                      <>
                        <button className="px-5 py-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium rounded-lg transition-colors flex items-center gap-2">
                          <Play size={16} />
                          View Bracket
                        </button>
                      </>
                    )}
                    {tournament.status === "completed" && (
                      <Link
                        href={`/tournaments/${tournament.id}`}
                        className="px-5 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors"
                      >
                        View Results
                      </Link>
                    )}
                    <ChevronRight size={20} className="text-neutral-500" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}