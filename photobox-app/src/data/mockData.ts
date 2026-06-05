export interface Photo {
  id: string;
  url: string;
  title: string;
  author: string;
  authorAvatar: string;
  likes: number;
  views: number;
  comments: number;
  timestamp: string;
  tags: string[];
  challenge?: string;
}

export interface Challenge {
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

export interface Event {
  id: string;
  title: string;
  description: string;
  startTime: string;
  location: string;
  participants: number;
  coverImage: string;
  type: "live" | "virtual" | "hybrid";
}

export interface Tournament {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  prize: string;
  participants: number;
  maxParticipants: number;
  status: "registration" | "active" | "completed";
  bracket: string;
}

export const mockPhotos: Photo[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    title: "Mountain Sunrise",
    author: "Emma Wilson",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50",
    likes: 234,
    views: 1890,
    comments: 45,
    timestamp: "2 hours ago",
    tags: ["landscape", "mountains", "sunrise"],
    challenge: "Nature's Best",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=800",
    title: "Ocean Waves",
    author: "James Chen",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50",
    likes: 189,
    views: 1456,
    comments: 32,
    timestamp: "4 hours ago",
    tags: ["ocean", "waves", "seascape"],
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800",
    title: "Forest Path",
    author: "Sarah Miller",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50",
    likes: 312,
    views: 2345,
    comments: 67,
    timestamp: "6 hours ago",
    tags: ["forest", "nature", "path"],
    challenge: "Hidden Trails",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800",
    title: "City Night",
    author: "Michael Brown",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50",
    likes: 156,
    views: 1234,
    comments: 28,
    timestamp: "8 hours ago",
    tags: ["city", "night", "urban"],
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800",
    title: "Misty Valley",
    author: "Lisa Anderson",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50",
    likes: 278,
    views: 1987,
    comments: 54,
    timestamp: "10 hours ago",
    tags: ["valley", "mist", "landscape"],
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
    title: "Sunlit Forest",
    author: "David Kim",
    authorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=50",
    likes: 201,
    views: 1678,
    comments: 41,
    timestamp: "12 hours ago",
    tags: ["forest", "sunlight", "nature"],
  },
];

export const mockChallenges: Challenge[] = [
  {
    id: "1",
    title: "Nature's Best",
    description: "Capture the beauty of nature in its finest form. Show us landscapes, wildlife, and natural phenomena.",
    startDate: "2026-06-01",
    endDate: "2026-06-30",
    prize: "$5,000 + Premium Subscription",
    participants: 1247,
    status: "active",
    coverImage: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600",
    category: "Nature",
  },
  {
    id: "2",
    title: "Urban Perspectives",
    description: "Reimagine city life through your lens. Capture architecture, street scenes, and urban stories.",
    startDate: "2026-06-15",
    endDate: "2026-07-15",
    prize: "$3,000 + Pro Camera Lens",
    participants: 892,
    status: "active",
    coverImage: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600",
    category: "Urban",
  },
  {
    id: "3",
    title: "Portrait Masters",
    description: "Show us your best portrait work. Capture emotion, character, and storytelling.",
    startDate: "2026-07-01",
    endDate: "2026-07-31",
    prize: "$4,000 + Portfolio Review",
    participants: 0,
    status: "upcoming",
    coverImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
    category: "Portrait",
  },
  {
    id: "4",
    title: "Hidden Trails",
    description: "Discover and photograph hidden paths, secret spots, and unexplored locations.",
    startDate: "2026-05-01",
    endDate: "2026-05-31",
    prize: "$2,500 + Outdoor Gear",
    participants: 1563,
    status: "ended",
    coverImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600",
    category: "Adventure",
  },
];

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Weekly Photo Walk",
    description: "Join fellow photographers for a guided walk through downtown. Perfect for networking and learning.",
    startTime: "2026-06-08T18:00:00",
    location: "Downtown Square",
    participants: 45,
    coverImage: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600",
    type: "hybrid",
  },
  {
    id: "2",
    title: "Wildlife Photography Workshop",
    description: "Learn techniques for capturing wildlife in their natural habitat with expert guidance.",
    startTime: "2026-06-10T09:00:00",
    location: "City Zoo",
    participants: 28,
    coverImage: "https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=600",
    type: "live",
  },
  {
    id: "3",
    title: "Night Photography Masterclass",
    description: "Master the art of low-light photography with hands-on practice sessions.",
    startTime: "2026-06-12T20:00:00",
    location: "Virtual Event",
    participants: 156,
    coverImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600",
    type: "virtual",
  },
];

export const mockTournaments: Tournament[] = [
  {
    id: "1",
    title: "Summer Championship",
    description: "The ultimate photography showdown. Submit your best work and compete for the grand prize.",
    startDate: "2026-06-15",
    endDate: "2026-07-15",
    prize: "$10,000 + Trophy",
    participants: 234,
    maxParticipants: 500,
    status: "registration",
    bracket: "single-elimination",
  },
  {
    id: "2",
    title: "Spring Classic",
    description: "A month-long competition with weekly elimination rounds.",
    startDate: "2026-05-01",
    endDate: "2026-05-31",
    prize: "$5,000 + Gear Package",
    participants: 456,
    maxParticipants: 456,
    status: "completed",
    bracket: "round-robin",
  },
];

export const mockLeaderboard = [
  { rank: 1, name: "Emma Wilson", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50", points: 15420, badges: 12 },
  { rank: 2, name: "James Chen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50", points: 14890, badges: 10 },
  { rank: 3, name: "Sarah Miller", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50", points: 13650, badges: 9 },
  { rank: 4, name: "Michael Brown", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50", points: 12340, badges: 8 },
  { rank: 5, name: "Lisa Anderson", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50", points: 11200, badges: 7 },
  { rank: 6, name: "David Kim", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=50", points: 10890, badges: 7 },
  { rank: 7, name: "Anna Garcia", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50", points: 9870, badges: 6 },
  { rank: 8, name: "Tom Wilson", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50", points: 8940, badges: 5 },
];

export const mockWinners = [
  {
    id: "1",
    name: "Emma Wilson",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    challenge: "Hidden Trails",
    photo: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400",
    prize: "$2,500",
    date: "May 2026",
  },
  {
    id: "2",
    name: "James Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    challenge: "Spring Vibes",
    photo: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400",
    prize: "$1,500",
    date: "April 2026",
  },
  {
    id: "3",
    name: "Sarah Miller",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    challenge: "Urban Shots",
    photo: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400",
    prize: "$3,000",
    date: "March 2026",
  },
];

export const subscriptionPlans = [
  {
    id: "basic",
    name: "Basic",
    price: 0,
    features: ["5 uploads per month", "Basic filters", "Community access", "Standard support"],
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 9.99,
    features: ["Unlimited uploads", "Advanced filters", "Priority support", "Analytics dashboard", "Featured placement"],
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: 19.99,
    features: ["Everything in Pro", "Exclusive challenges", "Pro badge", "24/7 support", "Monthly coaching call", "Portfolio website"],
    highlighted: false,
  },
];