"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, MessageCircle, Eye, MoreHorizontal, Clock, Users, MapPin, Calendar } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface PhotoCardProps {
  id: string;
  url: string;
  title: string;
  author: string;
  authorAvatar: string;
  likes: number;
  views: number;
  comments: number;
  timestamp: string;
  tags?: string[];
  challenge?: string;
  onLike?: (id: string) => void;
}

export function PhotoCard({
  id,
  url,
  title,
  author,
  authorAvatar,
  likes: initialLikes,
  views,
  comments,
  timestamp,
  tags,
  challenge,
  onLike,
}: PhotoCardProps) {
  const { favorites, toggleFavorite } = useApp();
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const isFavorited = favorites.includes(id);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes((prev) => (isLiked ? prev - 1 : prev + 1));
    onLike?.(id);
  };

  return (
    <div className="bg-neutral-800 rounded-xl overflow-hidden group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={url}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {challenge && (
          <div className="absolute top-3 left-3 bg-lime-500 text-neutral-900 text-xs font-semibold px-2 py-1 rounded">
            {challenge}
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => toggleFavorite(id)}
            className={`p-2 rounded-full transition-colors ${
              isFavorited
                ? "bg-lime-500 text-neutral-900"
                : "bg-black/50 text-white hover:bg-black/70"
            }`}
          >
            <Heart size={16} fill={isFavorited ? "currentColor" : "none"} />
          </button>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
            >
              <MoreHorizontal size={16} />
            </button>
            {showMenu && (
              <div className="absolute right-0 top-full mt-1 bg-neutral-900 rounded-lg shadow-xl py-1 min-w-[140px] z-10">
                <button className="w-full px-4 py-2 text-left text-sm text-white hover:bg-neutral-800 transition-colors">
                  Save to Collection
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-white hover:bg-neutral-800 transition-colors">
                  Share
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-white hover:bg-neutral-800 transition-colors">
                  Report
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-white font-medium mb-3">{title}</h3>
        <div className="flex items-center gap-3 mb-4">
          <img src={authorAvatar} alt={author} className="w-6 h-6 rounded-full object-cover" />
          <span className="text-neutral-400 text-sm">{author}</span>
          <span className="text-neutral-500 text-xs">• {timestamp}</span>
        </div>
        {tags && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span key={tag} className="text-xs text-neutral-500 bg-neutral-700 px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-4 pt-4 border-t border-neutral-700">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 transition-colors ${
              isLiked ? "text-lime-500" : "text-neutral-400 hover:text-lime-500"
            }`}
          >
            <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
            <span className="text-sm">{likes}</span>
          </button>
          <button className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
            <MessageCircle size={18} />
            <span className="text-sm">{comments}</span>
          </button>
          <button className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors ml-auto">
            <Eye size={18} />
            <span className="text-sm">{views}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface ChallengeCardProps {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  prize: string;
  participants: number;
  status: "active" | "upcoming" | "ended";
  coverImage: string;
  category: string;
}

export function ChallengeCard({
  id,
  title,
  description,
  startDate,
  endDate,
  prize,
  participants,
  status,
  coverImage,
  category,
}: ChallengeCardProps) {
  const statusColors = {
    active: "bg-lime-500 text-neutral-900",
    upcoming: "bg-blue-500 text-white",
    ended: "bg-neutral-600 text-neutral-300",
  };

  const statusLabels = {
    active: "Active",
    upcoming: "Upcoming",
    ended: "Ended",
  };

  return (
    <div className="bg-neutral-800 rounded-xl overflow-hidden group">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={coverImage}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColors[status]}`}>
            {statusLabels[status]}
          </span>
        </div>
        <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded">
          {category}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
        <p className="text-neutral-400 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center gap-4 text-sm text-neutral-500 mb-4">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{new Date(startDate).toLocaleDateString()} - {new Date(endDate).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-neutral-700">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-xs text-neutral-500">Prize</p>
              <p className="text-lime-500 font-semibold">{prize}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Participants</p>
              <p className="text-white font-medium">{participants.toLocaleString()}</p>
            </div>
          </div>
          <Link
            href={`/challenges/${id}`}
            className="px-4 py-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium rounded-lg transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  startTime: string;
  location: string;
  participants: number;
  coverImage: string;
  type: "live" | "virtual" | "hybrid";
}

export function EventCard({ id, title, description, startTime, location, participants, coverImage, type }: EventCardProps) {
  const typeColors = {
    live: "bg-red-500 text-white",
    virtual: "bg-blue-500 text-white",
    hybrid: "bg-purple-500 text-white",
  };

  const typeLabels = {
    live: "In-Person",
    virtual: "Virtual",
    hybrid: "Hybrid",
  };

  const eventDate = new Date(startTime);

  return (
    <div className="bg-neutral-800 rounded-xl overflow-hidden group">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={coverImage}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${typeColors[type]}`}>
            {typeLabels[type]}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-sm text-neutral-500 mb-3">
          <Clock size={14} />
          <span>{eventDate.toLocaleDateString()} at {eventDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
        <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
        <p className="text-neutral-400 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <MapPin size={14} />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <Users size={14} />
            <span>{participants} attending</span>
          </div>
        </div>
        <div className="mt-4">
          <Link
            href={`/live-events/${id}`}
            className="block w-full py-3 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium text-center rounded-lg transition-colors"
          >
            Join Event
          </Link>
        </div>
      </div>
    </div>
  );
}