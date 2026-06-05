"use client";

import React, { useState } from "react";
import { Check, X, Zap, Star, Crown, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { subscriptionPlans } from "@/data/mockData";

export default function SubscriptionsPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>("pro");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const features = {
    uploads: { basic: "5/month", pro: "Unlimited", premium: "Unlimited" },
    filters: { basic: "Basic", pro: "Advanced", premium: "Professional" },
    support: { basic: "Standard", pro: "Priority", premium: "24/7 VIP" },
    analytics: { basic: false, pro: true, premium: true },
    featured: { basic: false, pro: true, premium: true },
    challenges: { basic: "Limited", pro: "All", premium: "Exclusive" },
    badge: { basic: false, pro: true, premium: true },
    coaching: { basic: false, pro: false, premium: true },
    website: { basic: false, pro: false, premium: true },
  };

  const FeatureRow = ({ label, basic, pro, premium }: { label: string; basic: string | boolean; pro: string | boolean; premium: string | boolean }) => (
    <tr className="border-b border-neutral-800">
      <td className="py-4 px-4 text-neutral-300">{label}</td>
      <td className="py-4 px-4 text-center">
        {typeof basic === "boolean" ? (
          basic ? <Check className="mx-auto text-lime-500" size={20} /> : <X className="mx-auto text-neutral-600" size={20} />
        ) : (
          <span className="text-white">{basic}</span>
        )}
      </td>
      <td className="py-4 px-4 text-center bg-lime-500/5">
        {typeof pro === "boolean" ? (
          pro ? <Check className="mx-auto text-lime-500" size={20} /> : <X className="mx-auto text-neutral-600" size={20} />
        ) : (
          <span className="text-white font-medium">{pro}</span>
        )}
      </td>
      <td className="py-4 px-4 text-center">
        {typeof premium === "boolean" ? (
          premium ? <Check className="mx-auto text-lime-500" size={20} /> : <X className="mx-auto text-neutral-600" size={20} />
        ) : (
          <span className="text-white">{premium}</span>
        )}
      </td>
    </tr>
  );

  return (
    <Layout>
      <Navbar title="Subscriptions" />

      <div className="p-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Choose Your Plan</h1>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Unlock exclusive features and compete for bigger prizes with our premium plans
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                billingCycle === "monthly"
                  ? "bg-lime-500 text-neutral-900"
                  : "bg-neutral-800 text-neutral-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                billingCycle === "yearly"
                  ? "bg-lime-500 text-neutral-900"
                  : "bg-neutral-800 text-neutral-400 hover:text-white"
              }`}
            >
              Yearly
              <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {subscriptionPlans.map((plan) => {
            const Icon = plan.id === "basic" ? Star : plan.id === "pro" ? Zap : Crown;
            const price = billingCycle === "yearly" 
              ? (plan.price * 0.8).toFixed(2) 
              : plan.price.toFixed(2);
            
            return (
              <div
                key={plan.id}
                className={`relative bg-neutral-900 rounded-2xl p-8 border transition-all cursor-pointer ${
                  plan.highlighted
                    ? "border-lime-500 shadow-lg shadow-lime-500/10"
                    : "border-neutral-800 hover:border-neutral-700"
                } ${selectedPlan === plan.id ? "ring-2 ring-lime-500" : ""}`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-lime-500 text-neutral-900 px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Sparkles size={14} />
                    Most Popular
                  </div>
                )}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                  plan.highlighted ? "bg-lime-500 text-neutral-900" : "bg-neutral-800 text-neutral-400"
                }`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">${price}</span>
                  <span className="text-neutral-500">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-neutral-300">
                      <Check size={18} className="text-lime-500 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    plan.highlighted
                      ? "bg-lime-500 hover:bg-lime-600 text-neutral-900"
                      : "bg-neutral-800 hover:bg-neutral-700 text-white"
                  }`}
                >
                  {selectedPlan === plan.id ? "Selected" : "Choose Plan"}
                </button>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <div className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden">
          <div className="p-8 border-b border-neutral-800">
            <h2 className="text-2xl font-bold text-white text-center">Compare Plans</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-neutral-800">
                  <th className="py-4 px-4 text-left text-neutral-400 font-medium">Feature</th>
                  <th className="py-4 px-4 text-center text-neutral-400 font-medium">Basic</th>
                  <th className="py-4 px-4 text-center bg-lime-500/10 text-lime-500 font-medium">Pro</th>
                  <th className="py-4 px-4 text-center text-neutral-400 font-medium">Premium</th>
                </tr>
              </thead>
              <tbody>
                <FeatureRow label="Monthly Uploads" basic="5/month" pro="Unlimited" premium="Unlimited" />
                <FeatureRow label="Filters" basic="Basic" pro="Advanced" premium="Professional" />
                <FeatureRow label="Support" basic="Standard" pro="Priority" premium="24/7 VIP" />
                <FeatureRow label="Analytics Dashboard" basic={false} pro={true} premium={true} />
                <FeatureRow label="Featured Placement" basic={false} pro={true} premium={true} />
                <FeatureRow label="Challenge Access" basic="Limited" pro="All Challenges" premium="Exclusive" />
                <FeatureRow label="Pro Badge" basic={false} pro={true} premium={true} />
                <FeatureRow label="Monthly Coaching" basic={false} pro={false} premium={true} />
                <FeatureRow label="Portfolio Website" basic={false} pro={false} premium={true} />
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
              <h3 className="text-white font-semibold mb-2">Can I cancel anytime?</h3>
              <p className="text-neutral-400 text-sm">Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.</p>
            </div>
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
              <h3 className="text-white font-semibold mb-2">Is there a free trial?</h3>
              <p className="text-neutral-400 text-sm">Pro and Premium plans come with a 14-day free trial. No credit card required.</p>
            </div>
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
              <h3 className="text-white font-semibold mb-2">What payment methods do you accept?</h3>
              <p className="text-neutral-400 text-sm">We accept all major credit cards, PayPal, and Apple Pay.</p>
            </div>
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
              <h3 className="text-white font-semibold mb-2">Can I switch plans?</h3>
              <p className="text-neutral-400 text-sm">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}