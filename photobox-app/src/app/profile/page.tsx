"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Camera, 
  Settings, 
  Edit3, 
  MapPin, 
  Link as LinkIcon, 
  Calendar, 
  Trophy, 
  Heart, 
  Eye, 
  MessageCircle,
  Grid,
  Bookmark,
  Award,
  ChevronRight,
  Save
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { Tabs, Badge, Input } from "@/components/ui/Modal";
import { PhotoCard } from "@/components/ui/Card";
import { useAuth } from "@/context/AuthContext";
import { mockPhotos } from "@/data/mockData";

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("photos");
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editBio, setEditBio] = useState("Passionate photographer capturing life's beautiful moments. Nature and portrait enthusiast.");
  const [editLocation, setEditLocation] = useState("San Francisco, CA");

  const tabs = [
    { id: "photos", label: "Photos", count: user?.photos || 0 },
    { id: "saved", label: "Saved", count: 24 },
    { id: "achievements", label: "Achievements", count: 8 },
  ];

  const achievements = [
    { id: "1", name: "First Upload", icon: "📸", description: "Uploaded your first photo", earned: true },
    { id: "2", name: "Rising Star", icon: "⭐", description: "Reached 100 followers", earned: true },
    { id: "3", name: "Challenge Winner", icon: "🏆", description: "Won your first challenge", earned: true },
    { id: "4", name: "Pro Status", icon: "💎", description: "Reached 1,000 points", earned: true },
    { id: "5", name: "Community Star", icon: "🌟", description: "Reached 500 followers", earned: false },
    { id: "6", name: "Champion", icon: "👑", description: "Win 10 challenges", earned: false },
  ];

  const handleSave = () => {
    updateProfile({ name: editName });
    setIsEditing(false);
  };

  return (
    <Layout>
      <Navbar 
        title="Profile"
        actions={
          <div className="flex items-center gap-3">
            {isEditing ? (
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium px-4 py-2 rounded-lg transition-colors"
              >
                <Save size={18} />
                Save
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
              >
                <Edit3 size={18} />
                Edit Profile
              </button>
            )}
            <Link
              href="/settings"
              className="p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white rounded-lg transition-colors"
            >
              <Settings size={20} />
            </Link>
          </div>
        }
      />

      <div className="p-6">
        {/* Profile Header */}
        <div className="bg-neutral-900 rounded-2xl p-8 mb-8 border border-neutral-800">
          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Avatar */}
            <div className="relative">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-lime-500"
              />
              {isEditing && (
                <button className="absolute bottom-0 right-0 p-2 bg-lime-500 text-neutral-900 rounded-full hover:bg-lime-600 transition-colors">
                  <Camera size={16} />
                </button>
              )}
              <div className="absolute -top-2 -right-2 bg-lime-500 text-neutral-900 px-2 py-1 rounded-full text-xs font-semibold">
                PRO
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-neutral-400 mb-1">Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-neutral-400 mb-1">Bio</label>
                    <textarea
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-neutral-400 mb-1">Location</label>
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="w-full px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
                    <Badge variant="lime">Pro Member</Badge>
                  </div>
                  <p className="text-neutral-400 mb-4">{user?.role}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500 mb-6">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {editLocation}
                    </span>
                    <span className="flex items-center gap-1">
                      <LinkIcon size={14} />
                      photobox.app/@{user?.name?.toLowerCase().replace(" ", "")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Joined March 2025
                    </span>
                  </div>
                  <p className="text-neutral-300 max-w-xl">{editBio}</p>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="flex gap-8">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{user?.photos || 0}</p>
                <p className="text-neutral-500 text-sm">Photos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{user?.followers?.toLocaleString()}</p>
                <p className="text-neutral-500 text-sm">Followers</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{user?.following}</p>
                <p className="text-neutral-500 text-sm">Following</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-lime-500">{user?.points?.toLocaleString()}</p>
                <p className="text-neutral-500 text-sm">Points</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Tab Content */}
        {activeTab === "photos" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockPhotos.slice(0, 6).map((photo) => (
              <PhotoCard key={photo.id} {...photo} />
            ))}
          </div>
        )}

        {activeTab === "saved" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockPhotos.slice(2, 5).map((photo) => (
              <PhotoCard key={photo.id} {...photo} />
            ))}
          </div>
        )}

        {activeTab === "achievements" && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`bg-neutral-900 rounded-xl p-6 text-center border transition-colors ${
                  achievement.earned
                    ? "border-lime-500/30 hover:border-lime-500/50"
                    : "border-neutral-800 opacity-50"
                }`}
              >
                <div className="text-4xl mb-3">{achievement.icon}</div>
                <h4 className="text-white font-medium mb-1">{achievement.name}</h4>
                <p className="text-neutral-500 text-xs">{achievement.description}</p>
                {achievement.earned && (
                  <div className="mt-3">
                    <Badge variant="success" size="sm">Earned</Badge>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Subscription CTA */}
        {!isEditing && (
          <div className="mt-8 bg-gradient-to-r from-lime-500/10 to-emerald-500/10 rounded-xl p-6 border border-lime-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-lime-500/20 rounded-full flex items-center justify-center">
                  <Award size={24} className="text-lime-500" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Upgrade to Premium</h3>
                  <p className="text-neutral-400 text-sm">Unlock exclusive features and bigger prizes</p>
                </div>
              </div>
              <Link
                href="/subscriptions"
                className="px-5 py-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium rounded-lg transition-colors"
              >
                View Plans
              </Link>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}