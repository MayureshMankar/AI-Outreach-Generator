import React, { useState } from 'react';

interface MessageCardProps {
  title: string;
  content: string;
  onRefine: (instruction: string) => Promise<void>;
}

const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-400">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

const RefineIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
        <path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z"></path>
    </svg>
);


const RefineControls: React.FC<{ onAction: (instruction: string) => void }> = ({ onAction }) => {
  const [customInstruction, setCustomInstruction] = useState('');
  
  const quickActions = [
    'Make it shorter',
    'Make it more formal',
    'Make it more casual',
  ];

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInstruction.trim()) {
      onAction(customInstruction.trim());
      setCustomInstruction('');
    }
  };

  return (
    <div className="mt-3 p-3 bg-gray-800/50 rounded-md space-y-3">
        <div className="flex flex-wrap gap-2">
            {quickActions.map(action => (
                <button key={action} onClick={() => onAction(action)} className="px-2.5 py-1 text-xs font-medium rounded-md bg-sky-500/20 hover:bg-sky-500/40 text-sky-300 transition-colors">
                    {action}
                </button>
            ))}
        </div>
        <form onSubmit={handleCustomSubmit} className="flex gap-2">
            <input 
                type="text"
                value={customInstruction}
                onChange={(e) => setCustomInstruction(e.target.value)}
                placeholder="Or type a custom instruction..."
                className="flex-grow bg-gray-700 border border-gray-600 rounded-md py-1.5 px-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
            <button type="submit" className="px-3 py-1.5 text-sm font-medium rounded-md bg-sky-600 hover:bg-sky-500 text-white transition-colors">
                Go
            </button>
        </form>
    </div>
  );
};


export const MessageCard: React.FC<MessageCardProps> = ({ title, content, onRefine }) => {
  const [copied, setCopied] = useState(false);
  const [showRefine, setShowRefine] = useState(false);
  const [isRefining, setIsRefining] = useState(false);


  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleRefineAction = async (instruction: string) => {
    setIsRefining(true);
    try {
        await onRefine(instruction);
    } finally {
        setIsRefining(false);
        setShowRefine(false);
    }
  };


  return (
    <div className="bg-gray-900 rounded-xl p-4 border border-gray-800 shadow-lg transition-all hover:border-sky-500/50">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-cyan-400">{title}</h3>
        <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowRefine(!showRefine)}
              aria-expanded={showRefine}
              className={`px-3 py-1.5 text-sm font-medium rounded-md flex items-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-sky-500 ${
                 showRefine ? 'bg-sky-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              }`}
            >
              <RefineIcon/>
              <span className="ml-2">Refine</span>
            </button>
            <button 
              onClick={handleCopy}
              className={`px-3 py-1.5 text-sm font-medium rounded-md flex items-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-sky-500 ${
                copied
                  ? 'bg-green-500/20 text-green-300'
                  : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              }`}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span className="ml-2">{copied ? 'Copied!' : 'Copy'}</span>
            </button>
        </div>
      </div>
      <div className="relative text-gray-300 whitespace-pre-wrap bg-gray-800/50 p-3 rounded-md font-mono text-sm leading-relaxed">
        {isRefining && (
            <div className="absolute inset-0 bg-gray-800/70 flex items-center justify-center rounded-md animate-pulse">
                <span className="text-gray-300 font-semibold">Refining...</span>
            </div>
        )}
        {content}
      </div>
      {showRefine && <RefineControls onAction={handleRefineAction} />}
    </div>
  );
};