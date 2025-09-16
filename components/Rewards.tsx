import React from 'react';
import type { Reward } from '../types';
import { TicketIcon } from './icons/MiscIcons';

interface RewardsProps {
  rewards: Reward[];
  totalPoints: number;
  claimReward: (rewardId: string) => void;
}

const RewardItem: React.FC<{ reward: Reward, totalPoints: number, claimReward: (rewardId: string) => void }> = ({ reward, totalPoints, claimReward }) => {
    const canClaim = totalPoints >= reward.pointsRequired && !reward.claimed;
    
    const buttonStyles = reward.claimed 
        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
        : canClaim 
        ? 'bg-eco-green hover:bg-eco-green-dark text-white'
        : 'bg-gray-300 text-gray-500 cursor-not-allowed';

    return (
        <div className={`bg-white p-4 rounded-lg shadow flex items-center space-x-4 transition-opacity ${reward.claimed ? 'opacity-60' : ''}`}>
            <div className="flex-shrink-0 text-eco-secondary">
                <TicketIcon className="w-10 h-10" />
            </div>
            <div className="flex-grow">
                <p className="font-bold text-eco-text">{reward.name}</p>
                <p className="text-sm text-gray-500">{reward.description}</p>
                <p className="text-xs text-eco-green font-semibold mt-1">{reward.pointsRequired} Points</p>
            </div>
            <button 
                onClick={() => claimReward(reward.id)}
                disabled={!canClaim}
                className={`py-1 px-3 rounded-full text-sm font-semibold transition-colors ${buttonStyles}`}
            >
                {reward.claimed ? 'Claimed' : 'Claim'}
            </button>
        </div>
    );
}

const Rewards: React.FC<RewardsProps> = ({ rewards, totalPoints, claimReward }) => {
  const groupedRewards = rewards.reduce((acc, reward) => {
    const category = reward.category || 'General';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(reward);
    return acc;
  }, {} as Record<string, Reward[]>);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-eco-green-dark">Rewards</h2>
      {Object.entries(groupedRewards).map(([category, rewardsInCategory]) => (
        <div key={category}>
          <h3 className="text-xl font-semibold text-eco-text mb-3">{category}</h3>
          <div className="space-y-4">
            {rewardsInCategory.map(reward => (
              <RewardItem key={reward.id} reward={reward} totalPoints={totalPoints} claimReward={claimReward} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Rewards;