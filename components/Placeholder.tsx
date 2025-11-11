import React from 'react';

const MagicWandIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 16.5h4.5m-4.5-4.5h4.5m-4.5-4.5h4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75l-3.75 3.75-3.75-3.75" />
    </svg>
);

export const Placeholder: React.FC = () => {
  return (
    <div className="text-center p-8 border-2 border-dashed border-gray-800 rounded-2xl h-full flex flex-col justify-center items-center min-h-[60vh]">
        <div className="mb-4 p-4 bg-gray-800/50 rounded-full">
            <MagicWandIcon />
        </div>
      <h2 className="text-2xl font-bold text-gray-200 mb-2">Your personalized messages will appear here</h2>
      <p className="text-gray-400 max-w-md">
        Just fill in your details on the left, and let our AI assistant craft the perfect outreach for you.
      </p>
    </div>
  );
};