import React from 'react';
import { type OutreachResult, type MessageType } from '../types';
import { MessageCard } from './MessageCard';
import { Placeholder } from './Placeholder';

const LoadingSpinner = () => (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center">
        <svg className="w-16 h-16 text-sky-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <g>
                <circle cx="12" cy="3" r="1" fill="currentColor">
                    <animate id="l1" attributeName="r" values="1;2;1" begin="0;l2.end-0.2s" dur="0.6s" fill="freeze" />
                </circle>
                <circle cx="16.5" cy="5.5" r="1" fill="currentColor">
                    <animate id="l2" attributeName="r" values="1;2;1" begin="l1.end-0.4s" dur="0.6s" fill="freeze" />
                </circle>
                <circle cx="18.4" cy="9.8" r="1" fill="currentColor">
                    <animate id="l3" attributeName="r" values="1;2;1" begin="l2.end-0.4s" dur="0.6s" fill="freeze" />
                </circle>
                <circle cx="16.5" cy="14.2" r="1" fill="currentColor">
                    <animate id="l4" attributeName="r" values="1;2;1" begin="l3.end-0.4s" dur="0.6s" fill="freeze" />
                </circle>
                <circle cx="12" cy="16.5" r="1" fill="currentColor">
                    <animate id="l5" attributeName="r" values="1;2;1" begin="l4.end-0.4s" dur="0.6s" fill="freeze" />
                </circle>
                <circle cx="7.5" cy="14.2" r="1" fill="currentColor">
                    <animate id="l6" attributeName="r" values="1;2;1" begin="l5.end-0.4s" dur="0.6s" fill="freeze" />
                </circle>
                <circle cx="5.6" cy="9.8" r="1" fill="currentColor">
                    <animate id="l7" attributeName="r" values="1;2;1" begin="l6.end-0.4s" dur="0.6s" fill="freeze" />
                </circle>
                <circle cx="7.5" cy="5.5" r="1" fill="currentColor">
                    <animate id="l8" attributeName="r" values="1;2;1" begin="l7.end-0.4s" dur="0.6s" fill="freeze" />
                </circle>
            </g>
        </svg>
        <p className="mt-4 text-xl font-semibold text-gray-200">Generating your messages...</p>
        <p className="text-gray-400">The AI is crafting the perfect outreach for you.</p>
    </div>
);

interface OutputDisplayProps {
  results: OutreachResult[];
  isLoading: boolean;
  error: string | null;
  onRefine: (resultIndex: number, messageType: MessageType, instruction: string) => Promise<void>;
}

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ results, isLoading, error, onRefine }) => {
  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="bg-red-900/30 border border-red-600 text-red-300 px-4 py-3 rounded-lg flex items-center" role="alert">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
            <strong className="font-bold">Oops! An error occurred. </strong>
            <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return <Placeholder />;
  }

  return (
    <div className="space-y-10">
      {results.map((result, index) => (
        <div key={index} className="space-y-6 bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
           <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
             Outreach Plan for {result.companyName}
           </h2>
           {result.source && (
               <p className="text-sm text-gray-400 -mt-4 border-b border-gray-800 pb-4">
                   Personalization based on: <a href={result.source.uri} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">{result.source.title}</a>
               </p>
            )}
          <MessageCard 
            title="LinkedIn DM" 
            content={result.linkedin} 
            onRefine={(instruction) => onRefine(index, 'linkedin', instruction)}
          />
          <MessageCard 
            title="Cold Email" 
            content={`Subject: ${result.email.subject}\n\n${result.email.body}`}
            onRefine={(instruction) => onRefine(index, 'email', instruction)}
          />
          <MessageCard 
            title="Twitter / Instagram DM" 
            content={result.socialMedia}
            onRefine={(instruction) => onRefine(index, 'socialMedia', instruction)}
           />
        </div>
      ))}
    </div>
  );
};