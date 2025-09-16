
import React, { useState, useRef } from 'react';
import { ActivityType } from '../types';
import type { Activity, VerificationResult } from '../types';
import { ACTIVITY_DETAILS } from '../constants';
import { verifyActivityWithImage } from '../services/geminiService';
import { CheckCircleIcon, XCircleIcon, SparklesIcon, PhotoIcon, SpinnerIcon } from './icons/MiscIcons';


interface ActivityFormProps {
  addActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => void;
}

const ActivityForm: React.FC<ActivityFormProps> = ({ addActivity }) => {
  const [activityType, setActivityType] = useState<ActivityType>(ActivityType.Recycle);
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setVerificationResult(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description) {
      alert("Please add a description.");
      return;
    }

    if (imageFile) {
        setIsLoading(true);
        setVerificationResult(null);
        try {
            const result = await verifyActivityWithImage(activityType, imageFile);
            setVerificationResult(result);
            if (result.verified) {
                const points = ACTIVITY_DETAILS[activityType].points;
                addActivity({ type: activityType, description, points });
                resetForm();
            }
        } catch (error) {
            alert(error instanceof Error ? error.message : "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    } else {
        // Add activity without image verification
        const points = ACTIVITY_DETAILS[activityType].points;
        addActivity({ type: activityType, description, points });
        resetForm();
        alert("Activity added successfully!");
    }
  };

  const resetForm = () => {
    setActivityType(ActivityType.Recycle);
    setDescription('');
    setImageFile(null);
    setImagePreview(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  const VerificationDisplay: React.FC<{ result: VerificationResult }> = ({ result }) => (
    <div className={`mt-4 p-3 rounded-lg flex items-start space-x-3 ${result.verified ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'} border`}>
      {result.verified ? <CheckCircleIcon className="w-6 h-6 text-green-600" /> : <XCircleIcon className="w-6 h-6 text-red-600" />}
      <div>
        <p className={`font-bold ${result.verified ? 'text-green-800' : 'text-red-800'}`}>
          {result.verified ? 'Verification Successful!' : 'Verification Failed'}
        </p>
        <p className={`text-sm ${result.verified ? 'text-green-700' : 'text-red-700'}`}>
          {result.reason} (Confidence: {Math.round(result.confidence * 100)}%)
        </p>
      </div>
    </div>
  );

  return (
    <div>
        <h2 className="text-2xl font-bold text-eco-green-dark mb-4">Log New Activity</h2>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
            <div>
                <label htmlFor="activityType" className="block text-sm font-medium text-gray-700">Activity Type</label>
                <select id="activityType" value={activityType} onChange={(e) => setActivityType(e.target.value as ActivityType)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-eco-green focus:border-eco-green sm:text-sm rounded-md">
                    {Object.values(ActivityType).map(type => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-eco-green focus:border-eco-green" placeholder="e.g., Recycled this week's bottles"></textarea>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Add Photo (Optional)</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                        {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="mx-auto h-24 w-auto rounded-md"/>
                        ) : (
                            <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
                        )}
                        <div className="flex text-sm text-gray-600">
                            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-eco-green hover:text-eco-green-dark focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-eco-green">
                                <span>{imageFile ? "Change file" : "Upload a file"}</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" ref={fileInputRef}/>
                            </label>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                    </div>
                </div>
                {imageFile && (
                     <p className="text-xs text-center text-gray-500 mt-1">
                        AI verification will be performed. <SparklesIcon className="w-3 h-3 inline-block text-yellow-500" />
                    </p>
                )}
            </div>

            {verificationResult && <VerificationDisplay result={verificationResult} />}

            <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-eco-green hover:bg-eco-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-eco-green disabled:bg-gray-400">
                {isLoading ? <><SpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" /> Processing...</> : 'Log Activity'}
            </button>
        </form>
    </div>
  );
};

export default ActivityForm;
