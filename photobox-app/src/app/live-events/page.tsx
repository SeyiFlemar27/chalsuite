"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, Users, Clock, Video, ExternalLink, Filter, Search, Plus } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { Tabs, Badge } from "@/components/ui/Modal";
import { mockEvents } from "@/data/mockData";

export default function LiveEventsPage() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = [
    { id: "upcoming", label: "Upcoming", count: 5 },
    { id: "ongoing", label: "Ongoing", count: 2 },
    { id: "past", label: "Past Events", count: 12 },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "virtual":
        return <Video size={16} />;
      case "hybrid":
        return <Users size={16} />;
      default:
        return <MapPin size={16} />;
    }
  };

  return (
    <Layout>
      <Navbar
        title="Live Events"
        actions={
          <button className="flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium px-4 py-2 rounded-lg transition-colors">
            <Plus size={18} />
            <span className="hidden sm:inline">Create Event</span>
          </button>
        }
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Live Events & Workshops</h1>
            <p className="text-neutral-400">Join photography meetups, workshops, and virtual events</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-neutral-900 rounded-xl p-4 mb-6 border border-neutral-800">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events, workshops, meetups..."
              className="w-full pl-12 pr-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Featured Event */}
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl overflow-hidden mb-8 border border-purple-500/20">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800"
                alt="Featured Event"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:w-1/2 p-8 flex flex-col justify-center">
              <Badge variant="lime" size="md">Featured Event</Badge>
              <h2 className="text-2xl font-bold text-white mt-4 mb-2">Global Photography Summit 2026</h2>
              <p className="text-neutral-400 mb-6">
                Join photographers from around the world for a 3-day virtual summit featuring industry experts, portfolio reviews, and networking sessions.
              </p>
              <div className="flex flex-wrap gap-4 mb-6 text-sm text-neutral-400">
                <span className="flex items-center gap-2">
                  <Calendar size={16} />
                  June 20-22, 2026
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  10:00 AM - 6:00 PM
                </span>
                <span className="flex items-center gap-2">
                  <Users size={16} />
                  1,234 attending
                </span>
              </div>
              <button className="self-start px-6 py-3 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold rounded-lg transition-colors">
                Register Now
              </button>
            </div>
          </div>
        </div>

        {/* Event List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockEvents.map((event) => (
            <div key={event.id} className="bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 hover:border-neutral-700 transition-colors group">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={event.coverImage}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant={event.type === "virtual" ? "default" : "lime"} size="md">
                    <span className="flex items-center gap-1">
                      {getTypeIcon(event.type)}
                      {event.type === "virtual" ? "Virtual" : event.type === "hybrid" ? "Hybrid" : "In-Person"}
                    </span>
                  </Badge>
                </div>
                <div className="absolute bottom-3 right-3">
                  <div className="bg-black/70 backdrop-blur px-3 py-1.5 rounded-lg text-white text-sm">
                    <Clock size={14} className="inline mr-1" />
                    {new Date(event.startTime).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-white font-semibold text-lg mb-2">{event.title}</h3>
                <p className="text-neutral-400 text-sm mb-4 line-clamp-2">{event.description}</p>
                <div className="space-y-2 text-sm text-neutral-500 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    {new Date(event.startTime).toLocaleDateString()} at {new Date(event.startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={14} />
                    {event.participants} attending
                  </div>
                </div>
                <button className="w-full py-3 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium rounded-lg transition-colors">
                  Join Event
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-colors">
            Load More Events
          </button>
        </div>
      </div>
    </Layout>
  );
}