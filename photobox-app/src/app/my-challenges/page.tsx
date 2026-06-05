"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Trophy, Clock, Users, CheckCircle, XCircle, Eye, Upload, Award } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { Tabs, Badge } from "@/components/ui/Modal";
import { mockChallenges } from "@/data/mockData";

interface MyChallenge {
  id: string;
  title: string;
  status: "joined" | "submitted" | "won" | "lost";
  submissionDate?: string;
  rank?: number;
  totalParticipants: number;
  prize?: string;
  coverImage: string;
}

const mockMyChallenges: MyChallenge[] = [
  {
    id: "1",
    title: "Nature's Best",
    status: "submitted",
    submissionDate: "2026-06-04",
    totalParticipants: 1247,
    coverImage: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600",
  },
  {
    id: "2",
    title: "Hidden Trails",
    status: "won",
    submissionDate: "2026-05-28",
    rank: 3,
    totalParticipants: 1563,
    prize: "$2,500 + Outdoor Gear",
    coverImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600",
  },
  {
    id: "3",
    title: "Urban Perspectives",
    status: "joined",
    totalParticipants: 892,
    coverImage: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600",
  },
  {
    id: "4",
    title: "Portrait Masters",
    status: "joined",
    totalParticipants: 0,
    coverImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
  },
  {
    id: "5",
    title: "Spring Vibes",
    status: "lost",
    submissionDate: "2026-05-15",
    rank: 15,
    totalParticipants: 2341,
    coverImage: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600",
  },
];

export default function MyChallengesPage() {
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "All", count: mockMyChallenges.length },
    { id: "joined", label: "Joined", count: mockMyChallenges.filter(c => c.status === "joined").length },
    { id: "submitted", label: "Submitted", count: mockMyChallenges.filter(c => c.status === "submitted").length },
    { id: "won", label: "Won", count: mockMyChallenges.filter(c => c.status === "won").length },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "joined":
        return <Badge variant="lime">Active</Badge>;
      case "submitted":
        return <Badge variant="warning">Submitted</Badge>;
      case "won":
        return <Badge variant="success">Winner</Badge>;
      case "lost":
        return <Badge variant="default">Ended</Badge>;
      default:
        return null;
    }
  };

  const filteredChallenges = activeTab === "all" 
    ? mockMyChallenges 
    : mockMyChallenges.filter(c => c.status === activeTab);

  return (
    <Layout>
      <Navbar
        title="My Challenges"
        actions={
          <Link
            href="/challenges"
            className="flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Join Challenge</span>
          </Link>
        }
      />

      <div className="p-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-lime-500/10 text-lime-500 rounded-xl">
                <Trophy size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">5</p>
                <p className="text-sm text-neutral-500">Total Challenges</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-500/10 text-green-500 rounded-xl">
                <Award size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">1</p>
                <p className="text-sm text-neutral-500">Wins</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                <Upload size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">2</p>
                <p className="text-sm text-neutral-500">Submitted</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                <Users size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">4,643</p>
                <p className="text-sm text-neutral-500">Total Participants</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Challenge List */}
        <div className="space-y-4">
          {filteredChallenges.map((challenge) => (
            <div
              key={challenge.id}
              className="bg-neutral-900 rounded-xl p-4 border border-neutral-800 hover:border-neutral-700 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <img
                  src={challenge.coverImage}
                  alt={challenge.title}
                  className="w-full md:w-32 h-24 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-white font-semibold text-lg mb-1">{challenge.title}</h3>
                      {getStatusBadge(challenge.status)}
                    </div>
                    {challenge.status === "won" && (
                      <div className="bg-lime-500/20 text-lime-500 px-4 py-2 rounded-lg font-semibold">
                        {challenge.prize}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {challenge.totalParticipants.toLocaleString()} participants
                    </span>
                    {challenge.submissionDate && (
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        Submitted {new Date(challenge.submissionDate).toLocaleDateString()}
                      </span>
                    )}
                    {challenge.rank && (
                      <span className="flex items-center gap-1">
                        <Trophy size={14} />
                        Rank #{challenge.rank}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {challenge.status === "joined" && (
                    <button className="px-4 py-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium rounded-lg transition-colors">
                      Submit Photo
                    </button>
                  )}
                  {challenge.status === "submitted" && (
                    <>
                      <button className="p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white rounded-lg transition-colors">
                        <Eye size={20} />
                      </button>
                      <span className="text-yellow-500 text-sm font-medium">Awaiting Results</span>
                    </>
                  )}
                  {challenge.status === "won" && (
                    <Link
                      href={`/winners/${challenge.id}`}
                      className="px-4 py-2 bg-lime-500/20 hover:bg-lime-500/30 text-lime-500 font-medium rounded-lg transition-colors"
                    >
                      View Results
                    </Link>
                  )}
                  {challenge.status === "lost" && (
                    <Link
                      href={`/challenges/${challenge.id}`}
                      className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors"
                    >
                      View Challenge
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredChallenges.length === 0 && (
          <div className="text-center py-16 bg-neutral-900 rounded-xl border border-neutral-800">
            <Trophy size={48} className="mx-auto text-neutral-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No challenges found</h3>
            <p className="text-neutral-400 mb-6">Join a challenge to start competing</p>
            <Link
              href="/challenges"
              className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium px-5 py-2 rounded-lg transition-colors"
            >
              <Plus size={18} />
              Browse Challenges
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}