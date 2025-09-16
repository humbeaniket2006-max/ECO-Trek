import React, { useState } from 'react';
import Header from './Header';
import BottomNav from './BottomNav';
import ActivityList from './ActivityList';
import ActivityForm from './ActivityForm';
import ProgressTracker from './ProgressTracker';
import Rewards from './Rewards';
import AIAssistant from './AIAssistant';
import { useEcoTrek } from '../hooks/useEcoTrek';
import SchemaInfo from './SchemaInfo';

interface DashboardProps {
    onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeView, setActiveView] = useState('activities');
  const ecoTrekData = useEcoTrek();

  const renderContent = () => {
    switch (activeView) {
      case 'activities':
        return <ActivityList activities={ecoTrekData.activities} analysis={ecoTrekData.analysis} isLoading={ecoTrekData.isAiLoading} />;
      case 'add':
        return <ActivityForm addActivity={ecoTrekData.addActivity} />;
      case 'progress':
        return <ProgressTracker totalPoints={ecoTrekData.totalPoints} badges={ecoTrekData.badges} analysis={ecoTrekData.analysis} />;
       case 'assistant':
        return <AIAssistant chatHistory={ecoTrekData.chatHistory} onSendMessage={ecoTrekData.sendMessageToAI} isLoading={ecoTrekData.isAiLoading} />;
      case 'rewards':
        return <Rewards rewards={ecoTrekData.rewards} totalPoints={ecoTrekData.totalPoints} claimReward={ecoTrekData.claimReward} />;
      case 'schema':
        return <SchemaInfo />;
      default:
        return <ActivityList activities={ecoTrekData.activities} analysis={ecoTrekData.analysis} isLoading={ecoTrekData.isAiLoading} />;
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Header user={ecoTrekData.user} totalPoints={ecoTrekData.totalPoints} onLogout={onLogout} />
      <main className="flex-grow overflow-y-auto p-4 bg-eco-light">
        {renderContent()}
      </main>
      <BottomNav activeView={activeView} setActiveView={setActiveView} />
    </div>
  );
};

export default Dashboard;