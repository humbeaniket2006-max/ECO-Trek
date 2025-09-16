import React from 'react';
import type { Activity, AIAnalysis } from '../types';
import { ACTIVITY_DETAILS } from '../constants';
import { SparklesIcon, SpinnerIcon } from './icons/MiscIcons';

interface ActivityListProps {
  activities: Activity[];
  analysis: AIAnalysis | null;
  isLoading: boolean;
}

const InsightCard: React.FC<{ analysis: AIAnalysis | null, isLoading: boolean }> = ({ analysis, isLoading }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex items-start space-x-4 border-l-4 border-eco-secondary mb-4">
      <div className="flex-shrink-0 text-yellow-500 pt-1">
          <SparklesIcon className="w-6 h-6"/>
      </div>
      <div>
        <h3 className="font-bold text-eco-text">Leafy's Tip</h3>
        {isLoading && !analysis ? (
             <div className="flex items-center text-sm text-gray-500 mt-1">
                <SpinnerIcon className="w-4 h-4 mr-2 animate-spin" />
                <span>Leafy is thinking...</span>
            </div>
        ) : (
            <p className="text-gray-600 text-sm mt-1">{analysis?.personalizedSuggestion || "Log more activities to get personalized tips!"}</p>
        )}
      </div>
    </div>
  )
}

const ActivityItem: React.FC<{ activity: Activity }> = ({ activity }) => {
  const details = ACTIVITY_DETAILS[activity.type];
  
  return (
    <div className="bg-white rounded-lg shadow p-4 flex items-start space-x-4">
      <div className="flex-shrink-0 bg-eco-light rounded-full p-3 text-eco-green">
        {details.icon}
      </div>
      <div className="flex-grow">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-eco-text">{activity.type}</h3>
          <span className="text-sm font-semibold text-eco-secondary">+{activity.points} pts</span>
        </div>
        <p className="text-gray-600 text-sm mt-1">{activity.description}</p>
        <p className="text-gray-400 text-xs mt-2">{activity.timestamp.toLocaleDateString()}</p>
      </div>
       {activity.photoUrl && <img src={activity.photoUrl} alt={activity.type} className="w-16 h-16 rounded-md object-cover flex-shrink-0" />}
    </div>
  )
}

const ActivityList: React.FC<ActivityListProps> = ({ activities, analysis, isLoading }) => {
  return (
    <div className="space-y-4">
      <InsightCard analysis={analysis} isLoading={isLoading} />
      <h2 className="text-2xl font-bold text-eco-green-dark">Activity Log</h2>
      {activities.length > 0 ? (
        activities.map(activity => <ActivityItem key={activity.id} activity={activity} />)
      ) : (
        <p className="text-center text-gray-500">No activities logged yet. Tap 'Add' to start!</p>
      )}
    </div>
  );
};

export default ActivityList;