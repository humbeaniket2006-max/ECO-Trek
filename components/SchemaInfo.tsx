
import React from 'react';

const CodeBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <pre className="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto text-sm">
        <code>{children}</code>
    </pre>
);

const SchemaInfo: React.FC = () => {
    const usersSchema = `
users/{userId}
  - name: string
  - email: string
  - totalPoints: number
  - createdAt: timestamp
    `;

    const activitiesSchema = `
users/{userId}/activities/{activityId}
  - type: string ("Recycle", "PlantSapling", etc.)
  - description: string
  - photoUrl: string (optional, URL to image in Firebase Storage)
  - points: number
  - timestamp: timestamp
  - verification: object (optional)
    - verified: boolean
    - confidence: number
    - reason: string
    `;

    const rewardsSchema = `
rewards/{rewardId}
  - name: string
  - description: string
  - pointsRequired: number

users/{userId}/claimedRewards/{rewardId}
  - rewardId: string (reference to rewards collection)
  - claimedAt: timestamp
    `;


  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-eco-green-dark mb-2">Suggested Firestore Schema</h2>
      <p className="text-gray-600">
        This is a basic recommended schema for storing app data in Firebase Firestore. It's designed to be scalable and efficient for common queries.
      </p>

      <div>
        <h3 className="text-xl font-semibold text-eco-text mb-2">Users Collection</h3>
        <p className="text-gray-600 mb-2">Stores basic information for each user.</p>
        <CodeBlock>{usersSchema.trim()}</CodeBlock>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-eco-text mb-2">Activities Sub-collection</h3>
        <p className="text-gray-600 mb-2">A sub-collection under each user to store their logged activities. This scopes data per user, making security rules easier.</p>
        <CodeBlock>{activitiesSchema.trim()}</CodeBlock>
      </div>
      
      <div>
        <h3 className="text-xl font-semibold text-eco-text mb-2">Rewards Data Model</h3>
        <p className="text-gray-600 mb-2">A top-level collection for available rewards and a user sub-collection to track claimed rewards.</p>
        <CodeBlock>{rewardsSchema.trim()}</CodeBlock>
      </div>
    </div>
  );
};

export default SchemaInfo;
