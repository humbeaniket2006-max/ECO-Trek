import React from 'react';
import type { Badge, AIAnalysis } from '../types';
import { CheckCircleIcon, SparklesIcon } from './icons/MiscIcons'; // Assuming a generic icon for stats

interface ProgressTrackerProps {
  totalPoints: number;
  badges: Badge[];
  analysis: AIAnalysis | null;
}

const BadgeItem: React.FC<{ badge: Badge }> = ({ badge }) => {
    return (
        <div className={`flex items-center p-3 rounded-lg transition-opacity ${badge.unlocked ? 'bg-white shadow' : 'bg-gray-100 opacity-60'}`}>
            <div className="flex-shrink-0">
                {badge.icon}
            </div>
            <div className="ml-4">
                <p className={`font-bold ${badge.unlocked ? 'text-eco-text' : 'text-gray-600'}`}>{badge.name}</p>
                <p className="text-sm text-gray-500">{badge.description}</p>
            </div>
        </div>
    );
};

const InsightStat: React.FC<{ label: string, value: string | number }> = ({ label, value }) => (
    <div className="bg-eco-light p-3 rounded-md text-center">
        <p className="text-sm text-gray-600">{label}</p>
        <p className="text-lg font-bold text-eco-green-dark">{value}</p>
    </div>
);

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ totalPoints, badges, analysis }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-eco-green-dark mb-2">Your Progress</h2>
        <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-gray-600">Total Points</p>
            <p className="text-5xl font-bold text-eco-secondary">{totalPoints}</p>
        </div>
      </div>

       {analysis && (
         <div>
          <h3 className="text-xl font-bold text-eco-green-dark mb-4 flex items-center">
            <SparklesIcon className="w-6 h-6 text-yellow-500 mr-2" />
            AI-Powered Insights
          </h3>
          <div className="bg-white p-4 rounded-lg shadow space-y-3">
              <div className="grid grid-cols-2 gap-3">
                  <InsightStat label="Daily Streak" value={`${analysis.streak} Days`} />
                  <InsightStat label="Est. CO₂ Saved" value={`${analysis.co2SavedKg} kg`} />
                  <InsightStat label="Top Activity" value={analysis.mostFrequentActivity} />
                  <InsightStat label="Weekly Trend" value={analysis.weeklyTrend} />
              </div>
          </div>
        </div>
      )}

      <div>
        <h3 className="text-xl font-bold text-eco-green-dark mb-4">Achievements</h3>
        <div className="space-y-3">
            {badges.map(badge => (
                <BadgeItem key={badge.id} badge={badge} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
