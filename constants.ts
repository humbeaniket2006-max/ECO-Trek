import type { User, Activity, Reward, Badge } from './types';
import { ActivityType } from './types';
import React from 'react';
import { LeafIcon, RecycleIcon, TrashIcon, WalkIcon, CompostIcon } from './components/icons/ActivityIcons';
import { BadgeIcon } from './components/icons/MiscIcons';

export const MOCK_USER: User = {
  name: 'Alex Green',
  email: 'alex@ecotrek.com',
  totalPoints: 125,
};

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: '1',
    type: ActivityType.Recycle,
    description: 'Recycled plastics and glass bottles from the week.',
    points: 10,
    timestamp: new Date(new Date().setDate(new Date().getDate() - 1)), // Yesterday
  },
  {
    id: '2',
    type: ActivityType.PlantSapling,
    description: 'Planted an oak sapling in the community garden.',
    photoUrl: 'https://picsum.photos/seed/plant/300/200',
    points: 25,
    timestamp: new Date(new Date().setDate(new Date().getDate() - 2)), // 2 days ago
  },
  {
    id: '3',
    type: ActivityType.PickUpTrash,
    description: 'Cleaned up litter at the local park.',
    points: 15,
    timestamp: new Date(new Date().setDate(new Date().getDate() - 4)), // 4 days ago
  },
   {
    id: '4',
    type: ActivityType.Recycle,
    description: 'Recycled cardboard boxes.',
    points: 10,
    timestamp: new Date(new Date().setDate(new Date().getDate() - 3)), // 3 days ago
  },
];

export const MOCK_REWARDS: Reward[] = [
  {
    id: 'r1',
    name: '10% off at "The Green Cafe"',
    description: 'Enjoy a discount on organic coffee and snacks.',
    pointsRequired: 100,
    claimed: true,
    category: 'Food & Drink',
  },
  {
    id: 'r2',
    name: '$5 Gift Card for "Eco-Friendly Wares"',
    description: 'Get sustainable products for your home.',
    pointsRequired: 250,
    claimed: false,
    category: 'Shopping',
  },
  {
    id: 'r3',
    name: 'Free Seed Packet',
    description: 'Start your own little garden with a free packet of wildflower seeds.',
    pointsRequired: 50,
    claimed: true,
    category: 'Gardening',
  },
  {
    id: 'r4',
    name: 'Organic Veggie Box Discount',
    description: '15% off your first organic vegetable box delivery.',
    pointsRequired: 150,
    claimed: false,
    category: 'Food & Drink',
  },
];

export const ACTIVITY_DETAILS: Record<ActivityType, { icon: React.ReactNode; points: number; co2SavedKg: number }> = {
  [ActivityType.Recycle]: { icon: React.createElement(RecycleIcon, { className: "w-6 h-6" }), points: 10, co2SavedKg: 0.5 },
  [ActivityType.PlantSapling]: { icon: React.createElement(LeafIcon, { className: "w-6 h-6" }), points: 25, co2SavedKg: 5 },
  [ActivityType.PickUpTrash]: { icon: React.createElement(TrashIcon, { className: "w-6 h-6" }), points: 15, co2SavedKg: 0 },
  [ActivityType.WalkToWork]: { icon: React.createElement(WalkIcon, { className: "w-6 h-6" }), points: 5, co2SavedKg: 1.2 },
  [ActivityType.Compost]: { icon: React.createElement(CompostIcon, { className: "w-6 h-6" }), points: 10, co2SavedKg: 0.2 },
};


export const MOCK_BADGES: Badge[] = [
    { id: 'b1', name: 'Eco Starter', description: 'Log your first activity.', icon: React.createElement(BadgeIcon, { className: "w-8 h-8 text-yellow-500" }), unlocked: true },
    { id: 'b2', name: 'Recycling Champ', description: 'Log 5 recycling activities.', icon: React.createElement(BadgeIcon, { className: "w-8 h-8 text-blue-500" }), unlocked: true },
    { id: 'b3', name: 'Tree Hugger', description: 'Plant a sapling.', icon: React.createElement(BadgeIcon, { className: "w-8 h-8 text-green-500" }), unlocked: true },
    { id: 'b4', name: 'Park Guardian', description: 'Log 3 trash pickup activities.', icon: React.createElement(BadgeIcon, { className: "w-8 h-8 text-gray-500" }), unlocked: false },
    { id: 'b5', name: 'Century Club', description: 'Reach 100 points.', icon: React.createElement(BadgeIcon, { className: "w-8 h-8 text-red-500" }), unlocked: true },
    { id: 'b6', name: 'Green Commuter', description: 'Walk to work 10 times.', icon: React.createElement(BadgeIcon, { className: "w-8 h-8 text-indigo-500" }), unlocked: false },
];