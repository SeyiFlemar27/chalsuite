"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Trophy, Medal, Star, Calendar, Eye, Heart, MessageCircle, Award } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { Tabs, Badge } from "@/components/ui/Modal";
import { mockWinners } from "@/data/mockData";

export default function WinnersPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedWinner, setSelectedWinner] = useState<typeof mockWinners[0] | null>(null);

  const tabs = [
    { id: "all", label: "All Winners", count: undefined },
    { id: "this-month", label: "This Month", count: undefined },
    { id: "hall-of-fame", label: "Hall of Fame", count: undefined },
  ];

  const allWinners = [
    ...mockWinners,
    {
      id: "4",
      name: "Michael Brown",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      challenge: "Street Photography",
      photo: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400",
      prize: "$1,000",
      date: "February 2026",
    },
    {
      id: "5",
      name: "Lisa Anderson",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
      challenge: "Wildlife Week",
      photo: "https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=400",
      prize: "$2,000",
      date: "January 2026",
    },
  ];

  return (
    <Layout>
      <Navbar title="Winners" />

      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Challenge Winners</h1>
            <p className="text-neutral-400">Celebrating the best photographers and their amazing work</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-lime-500/10 text-lime-500 rounded-xl">
                <Trophy size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">156</p>
                <p className="text-sm text-neutral-500">Total Winners</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-xl">
                <Award size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">$45K+</p>
                <p className="text-sm text-neutral-500">Prizes Awarded</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                <Medal size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">89</p>
                <p className="text-sm text-neutral-500">Challenges Completed</p>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl">
                <Star size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">12</p>
                <p className="text-sm text-neutral-500">Hall of Fame</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Winner Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allWinners.map((winner) => (
            <div
              key={winner.id}
              className="bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 hover:border-lime-500/50 transition-all group cursor-pointer"
              onClick={() => setSelectedWinner(winner)}
            >
              <div className="relative">
                <img
                  src={winner.photo}
                  alt={winner.challenge}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-lime-500 text-neutral-900 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Trophy size={14} />
                  Winner
                </div>
                <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors">
                    <Heart size={16} />
                  </button>
                  <button className="p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors">
                    <Eye size={16} />
                  </button>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={winner.avatar}
                    alt={winner.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-lime-500"
                  />
                  <div>
                    <h3 className="text-white font-semibold">{winner.name}</h3>
                    <p className="text-neutral-500 text-sm">{winner.challenge}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                  <div>
                    <p className="text-xs text-neutral-500">Prize</p>
                    <p className="text-lime-500 font-semibold">{winner.prize}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-neutral-500">Won</p>
                    <p className="text-white text-sm">{winner.date}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Winner Spotlight Modal */}
        {selectedWinner && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedWinner(null)}
          >
            <div
              className="w-full max-w-2xl bg-neutral-900 rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedWinner.photo}
                  alt={selectedWinner.challenge}
                  className="w-full aspect-video object-cover"
                />
                <button
                  onClick={() => setSelectedWinner(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={selectedWinner.avatar}
                    alt={selectedWinner.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-lime-500"
                  />
                  <div>
                    <h2 className="text-2xl font-bold text-white">{selectedWinner.name}</h2>
                    <p className="text-neutral-400">Winner of {selectedWinner.challenge}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-neutral-800 rounded-xl p-4 text-center">
                    <p className="text-lime-500 font-bold text-xl">{selectedWinner.prize}</p>
                    <p className="text-neutral-500 text-sm">Prize</p>
                  </div>
                  <div className="bg-neutral-800 rounded-xl p-4 text-center">
                    <p className="text-white font-bold text-xl">2.4K</p>
                    <p className="text-neutral-500 text-sm">Likes</p>
                  </div>
                  <div className="bg-neutral-800 rounded-xl p-4 text-center">
                    <p className="text-white font-bold text-xl">{selectedWinner.date}</p>
                    <p className="text-neutral-500 text-sm">Won</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 py-3 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Heart size={20} />
                    Like Photo
                  </button>
                  <button className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
                    <MessageCircle size={20} />
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}