"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  CreditCard, 
  HelpCircle, 
  LogOut,
  ArrowLeft,
  Camera,
  Mail,
  Lock,
  Smartphone,
  Eye,
  EyeOff
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";

export default function SettingsPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [activeSection, setActiveSection] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);

  const sections = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy & Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "help", label: "Help & Support", icon: HelpCircle },
  ];

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <Layout>
      <Navbar
        title="Settings"
        actions={
          <Link
            href="/profile"
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </Link>
        }
      />

      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <nav className="bg-neutral-900 rounded-xl border border-neutral-800 p-4 space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeSection === section.id
                        ? "bg-lime-500/10 text-lime-500"
                        : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                    }`}
                  >
                    <Icon size={20} />
                    <span>{section.label}</span>
                  </button>
                );
              })}
              <hr className="border-neutral-800 my-4" />
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
              >
                <LogOut size={20} />
                <span>Sign Out</span>
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeSection === "profile" && (
              <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-8">
                <h2 className="text-xl font-semibold text-white mb-6">Profile Settings</h2>
                
                <div className="flex items-center gap-6 mb-8">
                  <div className="relative">
                    <img
                      src={user?.avatar}
                      alt=""
                      className="w-24 h-24 rounded-full object-cover"
                    />
                    <button className="absolute bottom-0 right-0 p-2 bg-lime-500 text-neutral-900 rounded-full hover:bg-lime-600 transition-colors">
                      <Camera size={16} />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{user?.name}</h3>
                    <p className="text-neutral-500 text-sm">{user?.email}</p>
                    <button className="mt-2 text-lime-500 hover:text-lime-400 text-sm font-medium">
                      Change Photo
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-2">Full Name</label>
                      <input
                        type="text"
                        defaultValue={user?.name}
                        className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-2">Username</label>
                      <input
                        type="text"
                        defaultValue={user?.name?.toLowerCase().replace(" ", "")}
                        className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
                      <input
                        type="email"
                        defaultValue={user?.email}
                        className="w-full pl-12 pr-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Bio</label>
                    <textarea
                      rows={4}
                      defaultValue="Passionate photographer capturing life's beautiful moments."
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500 resize-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-neutral-800">
                    <h3 className="text-white font-medium mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">Current Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
                          <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full pl-12 pr-12 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">New Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
                          <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="w-full pl-12 pr-12 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                          >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button className="px-6 py-3 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold rounded-lg transition-colors">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "notifications" && (
              <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-8">
                <h2 className="text-xl font-semibold text-white mb-6">Notification Preferences</h2>
                <div className="space-y-6">
                  {[
                    { label: "Email notifications", description: "Receive updates about challenges and events" },
                    { label: "Push notifications", description: "Get instant alerts on your device" },
                    { label: "Weekly digest", description: "Summary of your activity and achievements" },
                    { label: "Marketing emails", description: "News about new features and promotions" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-neutral-800 rounded-lg">
                      <div>
                        <h4 className="text-white font-medium">{item.label}</h4>
                        <p className="text-neutral-500 text-sm">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-neutral-700 peer-focus:ring-2 peer-focus:ring-lime-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-500"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "privacy" && (
              <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-8">
                <h2 className="text-xl font-semibold text-white mb-6">Privacy & Security</h2>
                <div className="space-y-6">
                  <div className="p-4 bg-neutral-800 rounded-lg">
                    <h4 className="text-white font-medium mb-2">Two-Factor Authentication</h4>
                    <p className="text-neutral-500 text-sm mb-4">Add an extra layer of security to your account</p>
                    <button className="flex items-center gap-2 bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-2 rounded-lg transition-colors">
                      <Smartphone size={18} />
                      Enable 2FA
                    </button>
                  </div>
                  <div className="p-4 bg-neutral-800 rounded-lg">
                    <h4 className="text-white font-medium mb-2">Profile Visibility</h4>
                    <p className="text-neutral-500 text-sm mb-4">Control who can see your profile</p>
                    <select className="w-full px-4 py-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white">
                      <option>Public - Anyone can see</option>
                      <option>Private - Only followers</option>
                      <option>Hidden - Only you</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "appearance" && (
              <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-8">
                <h2 className="text-xl font-semibold text-white mb-6">Appearance Settings</h2>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-medium mb-4">Theme</h4>
                    <div className="grid grid-cols-3 gap-4">
                      {["Dark", "Light", "System"].map((theme) => (
                        <button
                          key={theme}
                          className={`p-4 rounded-lg border transition-colors ${
                            theme === "Dark"
                              ? "bg-lime-500/10 border-lime-500 text-lime-500"
                              : "bg-neutral-800 border-neutral-700 text-neutral-400 hover:border-neutral-600"
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "billing" && (
              <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-8">
                <h2 className="text-xl font-semibold text-white mb-6">Billing & Subscription</h2>
                <div className="bg-lime-500/10 border border-lime-500/20 rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold">Pro Plan</h4>
                      <p className="text-neutral-400 text-sm">$9.99/month</p>
                    </div>
                    <Badge variant="lime">Active</Badge>
                  </div>
                </div>
                <Link
                  href="/subscriptions"
                  className="inline-flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Manage Subscription
                </Link>
              </div>
            )}

            {activeSection === "help" && (
              <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-8">
                <h2 className="text-xl font-semibold text-white mb-6">Help & Support</h2>
                <div className="space-y-4">
                  {["FAQ", "Contact Support", "Community Guidelines", "Report a Problem"].map((item) => (
                    <button
                      key={item}
                      className="w-full flex items-center justify-between p-4 bg-neutral-800 rounded-lg text-white hover:bg-neutral-700 transition-colors"
                    >
                      {item}
                      <span>→</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

function Badge({ variant, children }: { variant: string; children: React.ReactNode }) {
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
      variant === "lime" ? "bg-lime-500/20 text-lime-500" : "bg-neutral-700 text-neutral-300"
    }`}>
      {children}
    </span>
  );
}