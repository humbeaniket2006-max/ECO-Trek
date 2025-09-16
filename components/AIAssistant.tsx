import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { SparklesIcon, LeafIcon, SpinnerIcon } from './icons/MiscIcons';

interface AIAssistantProps {
    chatHistory: ChatMessage[];
    onSendMessage: (message: string) => void;
    isLoading: boolean;
}

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.sender === 'user';
    return (
        <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
            {!isUser && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green flex items-center justify-center">
                    <LeafIcon className="w-5 h-5 text-white" />
                </div>
            )}
            <div className={`max-w-xs md:max-w-md rounded-2xl px-4 py-2 ${isUser ? 'bg-eco-green text-white rounded-br-none' : 'bg-white text-eco-text shadow rounded-bl-none'}`}>
                <p className="text-sm">{message.text}</p>
            </div>
        </div>
    )
}

const AIAssistant: React.FC<AIAssistantProps> = ({ chatHistory, onSendMessage, isLoading }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom();
    }, [chatHistory, isLoading]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onSendMessage(input.trim());
            setInput('');
        }
    }

    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b bg-white">
                <h2 className="text-2xl font-bold text-eco-green-dark flex items-center">
                    <SparklesIcon className="w-6 h-6 text-yellow-500 mr-2" />
                    Chat with Leafy
                </h2>
                <p className="text-sm text-gray-500">Your personal eco-assistant.</p>
            </div>
            <div className="flex-grow p-4 space-y-4 overflow-y-auto">
                {chatHistory.map(msg => <ChatBubble key={msg.id} message={msg} />)}
                {isLoading && chatHistory[chatHistory.length - 1]?.sender === 'user' && (
                     <div className="flex items-end gap-2 justify-start">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green flex items-center justify-center">
                           <LeafIcon className="w-5 h-5 text-white" />
                        </div>
                        <div className="max-w-xs md:max-w-md rounded-2xl px-4 py-2 bg-white text-eco-text shadow rounded-bl-none">
                           <SpinnerIcon className="w-5 h-5 text-eco-green animate-spin" />
                        </div>
                     </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 bg-white border-t">
                <form onSubmit={handleSend} className="flex items-center space-x-2">
                    <input 
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about your progress..."
                        className="flex-grow block w-full px-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-eco-green focus:border-eco-green sm:text-sm rounded-full"
                        disabled={isLoading}
                    />
                    <button type="submit" disabled={isLoading} className="inline-flex items-center justify-center rounded-full h-10 w-10 bg-eco-green text-white hover:bg-eco-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-eco-green disabled:bg-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                            <path d="M3.105 3.105a.75.75 0 0 1 .89.256L4.7 4.5h10.6a.75.75 0 0 1 .75.75v10.6a.75.75 0 0 1-.75.75H4.7a.75.75 0 0 1-.75-.75V5.207l-.705-.705a.75.75 0 0 1 .256-.89Z" clipRule="evenodd" />
                            <path d="M5 5.25a.75.75 0 0 1 .75-.75h8.5a.75.75 0 0 1 .75.75v8.5a.75.75 0 0 1-.75.75h-8.5a.75.75 0 0 1-.75-.75v-8.5Z" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    )
};

export default AIAssistant;
