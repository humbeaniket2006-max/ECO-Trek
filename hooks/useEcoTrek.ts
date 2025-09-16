import { useState, useCallback, useMemo, useEffect } from 'react';
import type { User, Activity, Reward, Badge, AIAnalysis, ChatMessage } from '../types';
import { MOCK_USER, MOCK_ACTIVITIES, MOCK_REWARDS, MOCK_BADGES } from '../constants';
import { getAIAnalysisAndReply } from '../services/geminiService';

export const useEcoTrek = () => {
  const [activities, setActivities] = useState<Activity[]>(MOCK_ACTIVITIES);
  const initialTotalPoints = useMemo(() => activities.reduce((sum, activity) => sum + activity.points, 0), [activities]);

  const [user, setUser] = useState<User>({...MOCK_USER, totalPoints: initialTotalPoints });
  const [rewards, setRewards] = useState<Reward[]>(MOCK_REWARDS);
  const [badges] = useState<Badge[]>(MOCK_BADGES);
  
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(true);

  useEffect(() => {
    // Fetch initial analysis and welcome message
    const fetchInitialData = async () => {
      try {
        const { analysis, reply } = await getAIAnalysisAndReply(activities, []);
        setAnalysis(analysis);
        setChatHistory([{ id: new Date().toISOString(), sender: 'ai', text: reply }]);
      } catch (error) {
        console.error(error);
        const errorMessage = "Sorry, I'm having trouble connecting right now. Please try again later.";
        setChatHistory([{ id: new Date().toISOString(), sender: 'ai', text: errorMessage }]);
      } finally {
        setIsAiLoading(false);
      }
    };
    fetchInitialData();
  }, [activities]);

  const addActivity = useCallback((newActivity: Omit<Activity, 'id' | 'timestamp'>) => {
    setActivities(prevActivities => {
      const activityToAdd: Activity = {
        ...newActivity,
        id: new Date().toISOString(),
        timestamp: new Date(),
      };
      return [activityToAdd, ...prevActivities];
    });
    setUser(prevUser => ({
        ...prevUser,
        totalPoints: prevUser.totalPoints + newActivity.points,
    }));
  }, []);

  const claimReward = useCallback((rewardId: string) => {
    const rewardToClaim = rewards.find(r => r.id === rewardId);
    if (!rewardToClaim) {
        console.error("Reward not found");
        return;
    }

    // Explicitly check if the reward has already been claimed.
    // This acts as a safeguard, even though the UI should prevent this action.
    if (rewardToClaim.claimed) {
        alert("This reward has already been claimed.");
        return;
    }

    if (user.totalPoints >= rewardToClaim.pointsRequired) {
        setUser(prevUser => ({
            ...prevUser,
            totalPoints: prevUser.totalPoints - rewardToClaim.pointsRequired,
        }));
        setRewards(prevRewards => 
            prevRewards.map(reward => 
                reward.id === rewardId ? { ...reward, claimed: true } : reward
            )
        );
    } else {
        alert("You don't have enough points to claim this reward.");
    }
  }, [user.totalPoints, rewards]);

  const sendMessageToAI = useCallback(async (message: string) => {
      const userMessage: ChatMessage = { id: new Date().toISOString(), sender: 'user', text: message };
      const newChatHistory = [...chatHistory, userMessage];
      setChatHistory(newChatHistory);
      setIsAiLoading(true);

      try {
          const { analysis, reply } = await getAIAnalysisAndReply(activities, newChatHistory);
          setAnalysis(analysis); // Update analysis with latest info
          const aiMessage: ChatMessage = { id: new Date().toISOString() + '_ai', sender: 'ai', text: reply };
          setChatHistory(prev => [...prev, aiMessage]);
      } catch (error) {
          const errorMessage = "My circuits are a bit fuzzy... I couldn't process that. Please try again.";
          const aiMessage: ChatMessage = { id: new Date().toISOString() + '_ai', sender: 'ai', text: errorMessage };
          setChatHistory(prev => [...prev, aiMessage]);
      } finally {
          setIsAiLoading(false);
      }

  }, [activities, chatHistory]);

  return { user, activities, rewards, badges, totalPoints: user.totalPoints, addActivity, claimReward, analysis, chatHistory, sendMessageToAI, isAiLoading };
};