import type { Activity } from '../types';
import { ACTIVITY_DETAILS } from '../constants';

export const calculateActivityStats = (activities: Activity[]) => {
  if (activities.length === 0) {
    return {
      mostFrequentActivity: 'None',
      streak: 0,
      co2SavedKg: 0,
    };
  }

  // Most Frequent Activity
  const activityCounts = activities.reduce((acc, activity) => {
    acc[activity.type] = (acc[activity.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostFrequentActivity = Object.keys(activityCounts).reduce((a, b) =>
    activityCounts[a] > activityCounts[b] ? a : b
  );

  // CO2 Saved
  const co2SavedKg = activities.reduce((acc, activity) => {
    return acc + (ACTIVITY_DETAILS[activity.type]?.co2SavedKg || 0);
  }, 0);

  // Streak Calculation
  const sortedActivities = [...activities].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  const uniqueDays = [...new Set(sortedActivities.map(a => a.timestamp.toISOString().split('T')[0]))];
  
  if (uniqueDays.length === 0) {
    return { mostFrequentActivity, streak: 0, co2SavedKg: parseFloat(co2SavedKg.toFixed(2)) };
  }

  let streak = 0;
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const todayStr = today.toISOString().split('T')[0];
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  // Check if there was an activity today or yesterday to start the streak count
  if (uniqueDays[0] === todayStr || uniqueDays[0] === yesterdayStr) {
      streak = 1;
      let lastDate = new Date(uniqueDays[0]);

      for (let i = 1; i < uniqueDays.length; i++) {
          const currentDate = new Date(uniqueDays[i]);
          const diffTime = lastDate.getTime() - currentDate.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          
          if (diffDays === 1) {
              streak++;
              lastDate = currentDate;
          } else {
              break;
          }
      }
  }

  return {
    mostFrequentActivity,
    streak,
    co2SavedKg: parseFloat(co2SavedKg.toFixed(2)),
  };
};
