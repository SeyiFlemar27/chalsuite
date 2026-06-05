"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Camera, 
  Trophy, 
  Users, 
  Star, 
  ChevronRight, 
  Play, 
  Award,
  Globe,
  Zap,
  Shield,
  Heart
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { mockPhotos, mockChallenges } from "@/data/mockData";

export default function LandingPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const [email, setEmail] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push("/dashboard");
    } else {
      setShowLoginModal(true);
    }
  };

  const features = [
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Weekly Challenges",
      description: "Participate in exciting photography challenges and win amazing prizes.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Global Community",
      description: "Connect with photographers from around the world and share your passion.",
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Get Recognized",
      description: "Build your portfolio, gain followers, and become a recognized photographer.",
    },
  ];

  const stats = [
    { value: "50K+", label: "Active Photographers" },
    { value: "1M+", label: "Photos Uploaded" },
    { value: "$100K+", label: "Prizes Awarded" },
    { value: "500+", label: "Challenges Completed" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-lg border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-lime-500 rounded-lg flex items-center justify-center">
              <span className="text-neutral-900 font-bold text-xl">P</span>
            </div>
            <span className="text-white font-bold text-xl">Photobox</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/feed" className="text-neutral-400 hover:text-white transition-colors">
              Feed
            </Link>
            <Link href="/challenges" className="text-neutral-400 hover:text-white transition-colors">
              Challenges
            </Link>
            <Link href="/leaderboards" className="text-neutral-400 hover:text-white transition-colors">
              Leaderboards
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="flex items-center gap-2 text-white hover:text-lime-500 transition-colors"
              >
                <img src={user?.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                <span className="hidden sm:block">Dashboard</span>
              </Link>
            ) : (
              <>
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="text-white hover:text-lime-500 transition-colors"
                >
                  Sign In
                </button>
                <Link
                  href="/auth/register"
                  className="bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold px-5 py-2 rounded-lg transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-lime-500/10 text-lime-500 px-4 py-2 rounded-full mb-6">
                <Zap size={16} />
                <span className="text-sm font-medium">Join 50,000+ photographers</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Capture. Compete.
                <span className="text-lime-500"> Win.</span>
              </h1>
              <p className="text-xl text-neutral-400 mb-8 max-w-lg">
                The ultimate photography competition platform. Challenge yourself, showcase your skills, and win exciting prizes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGetStarted}
                  className="flex items-center justify-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold px-8 py-4 rounded-xl transition-colors"
                >
                  Start Your Journey
                  <ChevronRight size={20} />
                </button>
                <button className="flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white font-medium px-8 py-4 rounded-xl transition-colors">
                  <Play size={20} />
                  Watch Demo
                </button>
              </div>
              <div className="flex items-center gap-8 mt-12 pt-8 border-t border-neutral-800">
                <div>
                  <p className="text-3xl font-bold text-white">500+</p>
                  <p className="text-neutral-500">Active Challenges</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">$100K+</p>
                  <p className="text-neutral-500">Prizes Given</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">50K+</p>
                  <p className="text-neutral-500">Members</p>
                </div>
              </div>
            </div>
            <div className="relative animate-slide-in">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src={mockPhotos[0].url}
                    alt=""
                    className="w-full aspect-[3/4] object-cover rounded-2xl"
                  />
                  <img
                    src={mockPhotos[1].url}
                    alt=""
                    className="w-full aspect-square object-cover rounded-2xl"
                  />
                </div>
                <div className="space-y-4 pt-8">
                  <img
                    src={mockPhotos[2].url}
                    alt=""
                    className="w-full aspect-square object-cover rounded-2xl"
                  />
                  <img
                    src={mockPhotos[3].url}
                    alt=""
                    className="w-full aspect-[3/4] object-cover rounded-2xl"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-lime-500 text-neutral-900 p-4 rounded-xl">
                <div className="flex items-center gap-3">
                  <Award size={32} />
                  <div>
                    <p className="font-bold">Weekly Winner</p>
                    <p className="text-sm opacity-70">$500 Prize</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose Photobox?</h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Everything you need to grow as a photographer and showcase your best work.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-neutral-800/50 border border-neutral-700 rounded-2xl p-8 hover:border-lime-500/50 transition-colors group"
              >
                <div className="w-14 h-14 bg-lime-500/10 text-lime-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-lime-500 group-hover:text-neutral-900 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-neutral-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Challenges Preview */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">Active Challenges</h2>
              <p className="text-neutral-400">Compete for exciting prizes</p>
            </div>
            <Link
              href="/challenges"
              className="flex items-center gap-2 text-lime-500 hover:text-lime-400 font-medium"
            >
              View All
              <ChevronRight size={20} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockChallenges.slice(0, 3).map((challenge) => (
              <div
                key={challenge.id}
                className="bg-neutral-800 rounded-xl overflow-hidden group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={challenge.coverImage}
                    alt={challenge.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-lime-500 text-neutral-900 text-xs font-semibold px-3 py-1 rounded-full">
                    {challenge.status === "active" ? "Active" : "Upcoming"}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-white font-semibold text-lg mb-2">{challenge.title}</h3>
                  <p className="text-neutral-400 text-sm mb-4 line-clamp-2">{challenge.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lime-500 font-semibold">{challenge.prize}</span>
                    <span className="text-neutral-500 text-sm">{challenge.participants.toLocaleString()} participants</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-lime-500/10 to-emerald-500/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-neutral-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-neutral-800 rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-lime-500/10 rounded-full blur-3xl" />
            <div className="relative">
              <Camera className="w-16 h-16 text-lime-500 mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
              <p className="text-neutral-400 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of photographers who are already sharing their best work and winning amazing prizes.
              </p>
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold px-8 py-4 rounded-xl transition-colors"
              >
                Create Free Account
                <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-lime-500 rounded-lg flex items-center justify-center">
                <span className="text-neutral-900 font-bold text-xl">P</span>
              </div>
              <span className="text-white font-bold text-xl">Photobox</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-neutral-400">
              <Link href="/feed" className="hover:text-white transition-colors">Feed</Link>
              <Link href="/challenges" className="hover:text-white transition-colors">Challenges</Link>
              <Link href="/leaderboards" className="hover:text-white transition-colors">Leaderboards</Link>
              <Link href="/profile" className="hover:text-white transition-colors">Profile</Link>
            </div>
            <p className="text-neutral-500 text-sm">
              © 2026 Photobox. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setShowLoginModal(false)}
        >
          <div
            className="w-full max-w-md bg-neutral-900 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-neutral-800">
              <div className="flex items-center justify-between">
                <h2 className="text-white text-xl font-semibold">Welcome Back</h2>
                <button
                  onClick={() => setShowLoginModal(false)}
                  className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
                />
              </div>
              <button
                onClick={() => {
                  setShowLoginModal(false);
                  router.push("/dashboard");
                }}
                className="w-full bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold py-3 rounded-lg transition-colors"
              >
                Sign In
              </button>
              <p className="text-center text-neutral-400 text-sm">
                Don't have an account?{" "}
                <Link href="/auth/register" className="text-lime-500 hover:underline">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}