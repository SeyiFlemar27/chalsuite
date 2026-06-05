"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, 
  Upload, 
  Image, 
  X, 
  Plus, 
  Calendar,
  DollarSign,
  Users,
  Tag,
  FileText,
  AlertCircle
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Navbar } from "@/components/ui/Button";
import { Input, Select, Badge } from "@/components/ui/Modal";

export default function CreateChallengePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("nature");
  const [prize, setPrize] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [maxParticipants, setMaxParticipants] = useState("");
  const [rules, setRules] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    { value: "nature", label: "Nature" },
    { value: "portrait", label: "Portrait" },
    { value: "urban", label: "Urban" },
    { value: "wildlife", label: "Wildlife" },
    { value: "macro", label: "Macro" },
    { value: "abstract", label: "Abstract" },
    { value: "street", label: "Street" },
    { value: "architecture", label: "Architecture" },
  ];

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleImageUpload = () => {
    // Simulated image upload
    setCoverImage("https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600");
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!title.trim()) newErrors.title = "Title is required";
      if (!description.trim()) newErrors.description = "Description is required";
      if (!category) newErrors.category = "Category is required";
    }

    if (currentStep === 2) {
      if (!startDate) newErrors.startDate = "Start date is required";
      if (!endDate) newErrors.endDate = "End date is required";
      if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
        newErrors.endDate = "End date must be after start date";
      }
    }

    if (currentStep === 3) {
      if (!prize.trim()) newErrors.prize = "Prize information is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    router.push("/challenges");
  };

  return (
    <Layout>
      <Navbar
        title="Create Challenge"
        actions={
          <Link
            href="/challenges"
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </Link>
        }
      />

      <div className="p-6 max-w-4xl mx-auto">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {["Basic Info", "Schedule", "Rewards & Rules"].map((label, index) => (
            <div key={label} className="flex items-center">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    step > index + 1
                      ? "bg-lime-500 text-neutral-900"
                      : step === index + 1
                      ? "bg-lime-500 text-neutral-900"
                      : "bg-neutral-800 text-neutral-400"
                  }`}
                >
                  {step > index + 1 ? "✓" : index + 1}
                </div>
                <span className={`font-medium hidden sm:block ${
                  step === index + 1 ? "text-white" : "text-neutral-400"
                }`}>
                  {label}
                </span>
              </div>
              {index < 2 && (
                <div className={`w-16 sm:w-32 h-1 mx-4 rounded ${
                  step > index + 1 ? "bg-lime-500" : "bg-neutral-800"
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="p-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-2">Basic Information</h2>
              <p className="text-neutral-400 mb-8">Tell us about your challenge</p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Challenge Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a compelling title"
                    className={`w-full px-4 py-3 bg-neutral-800 border ${
                      errors.title ? "border-red-500" : "border-neutral-700"
                    } rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500`}
                  />
                  {errors.title && (
                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle size={14} />
                      {errors.title}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your challenge, theme, and what you're looking for..."
                    rows={4}
                    className={`w-full px-4 py-3 bg-neutral-800 border ${
                      errors.description ? "border-red-500" : "border-neutral-700"
                    } rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500 resize-none`}
                  />
                  {errors.description && (
                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle size={14} />
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className={`w-full px-4 py-3 bg-neutral-800 border ${
                        errors.category ? "border-red-500" : "border-neutral-700"
                      } rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500`}
                    >
                      {categories.map((cat) => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">
                      Cover Image
                    </label>
                    <button
                      onClick={handleImageUpload}
                      className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-left text-neutral-400 hover:bg-neutral-700 transition-colors flex items-center gap-3"
                    >
                      {coverImage ? (
                        <img src={coverImage} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      ) : (
                        <Image size={20} />
                      )}
                      {coverImage ? "Change Image" : "Upload Cover Image"}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Tags
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                      placeholder="Add tags"
                      className="flex-1 px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
                    />
                    <button
                      onClick={addTag}
                      className="px-4 py-3 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-medium rounded-lg transition-colors"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <Badge key={tag} variant="lime" size="md">
                          #{tag}
                          <button onClick={() => removeTag(tag)} className="ml-2 hover:text-white">
                            <X size={14} />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Schedule */}
          {step === 2 && (
            <div className="p-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-2">Schedule & Timing</h2>
              <p className="text-neutral-400 mb-8">Set when your challenge starts and ends</p>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className={`w-full px-4 py-3 bg-neutral-800 border ${
                        errors.startDate ? "border-red-500" : "border-neutral-700"
                      } rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500`}
                    />
                    {errors.startDate && (
                      <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.startDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className={`w-full px-4 py-3 bg-neutral-800 border ${
                        errors.endDate ? "border-red-500" : "border-neutral-700"
                      } rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500`}
                    />
                    {errors.endDate && (
                      <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.endDate}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Maximum Participants (optional)
                  </label>
                  <input
                    type="number"
                    value={maxParticipants}
                    onChange={(e) => setMaxParticipants(e.target.value)}
                    placeholder="Leave empty for unlimited"
                    className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500"
                  />
                </div>

                <div className="bg-neutral-800 rounded-xl p-6">
                  <h3 className="text-white font-medium mb-4">Duration Summary</h3>
                  {startDate && endDate ? (
                    <div className="flex items-center gap-4">
                      <div className="flex-1 text-center p-4 bg-neutral-900 rounded-lg">
                        <p className="text-sm text-neutral-500 mb-1">Starts</p>
                        <p className="text-white font-medium">{new Date(startDate).toLocaleDateString()}</p>
                      </div>
                      <div className="text-neutral-500">→</div>
                      <div className="flex-1 text-center p-4 bg-neutral-900 rounded-lg">
                        <p className="text-sm text-neutral-500 mb-1">Ends</p>
                        <p className="text-white font-medium">{new Date(endDate).toLocaleDateString()}</p>
                      </div>
                      <div className="flex-1 text-center p-4 bg-lime-500/10 rounded-lg">
                        <p className="text-sm text-neutral-500 mb-1">Duration</p>
                        <p className="text-lime-500 font-medium">
                          {Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))} days
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-neutral-500">Select start and end dates to see duration</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Rewards & Rules */}
          {step === 3 && (
            <div className="p-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-2">Rewards & Rules</h2>
              <p className="text-neutral-400 mb-8">Define the prizes and guidelines</p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Prize Details
                  </label>
                  <input
                    type="text"
                    value={prize}
                    onChange={(e) => setPrize(e.target.value)}
                    placeholder="e.g., $5,000 + Premium Camera"
                    className={`w-full px-4 py-3 bg-neutral-800 border ${
                      errors.prize ? "border-red-500" : "border-neutral-700"
                    } rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500`}
                  />
                  {errors.prize && (
                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle size={14} />
                      {errors.prize}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Challenge Rules & Guidelines
                  </label>
                  <textarea
                    value={rules}
                    onChange={(e) => setRules(e.target.value)}
                    placeholder="Enter the rules participants must follow..."
                    rows={6}
                    className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-lime-500 resize-none"
                  />
                </div>

                <div className="bg-lime-500/10 border border-lime-500/20 rounded-xl p-6">
                  <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                    <FileText size={20} className="text-lime-500" />
                    Challenge Summary
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-neutral-500">Title:</span>
                      <span className="text-white ml-2">{title || "-"}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500">Category:</span>
                      <span className="text-white ml-2 capitalize">{category}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500">Duration:</span>
                      <span className="text-white ml-2">
                        {startDate && endDate
                          ? `${Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))} days`
                          : "-"}
                      </span>
                    </div>
                    <div>
                      <span className="text-neutral-500">Prize:</span>
                      <span className="text-lime-500 ml-2 font-medium">{prize || "-"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between p-6 bg-neutral-800/50 border-t border-neutral-800">
            <button
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className="px-6 py-3 text-neutral-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Back
            </button>
            {step < 3 ? (
              <button
                onClick={handleNext}
                className="px-6 py-3 bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold rounded-lg transition-colors"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-6 py-3 bg-lime-500 hover:bg-lime-600 disabled:bg-neutral-600 text-neutral-900 font-semibold rounded-lg transition-colors flex items-center gap-2"
              >
                {isSubmitting ? "Creating..." : "Create Challenge"}
              </button>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}