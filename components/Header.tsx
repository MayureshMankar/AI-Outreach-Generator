import React from 'react';

const SparkleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 inline-block mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v2.586l1.707-1.707a1 1 0 111.414 1.414L12.414 8H15a1 1 0 110 2h-2.586l1.707 1.707a1 1 0 11-1.414 1.414L11 11.586V15a1 1 0 11-2 0v-3.414l-1.707 1.707a1 1 0 11-1.414-1.414L7.586 10H5a1 1 0 110-2h2.586L5.793 6.293a1 1 0 011.414-1.414L9 6.414V4a1 1 0 011-1zM2.5 9.5a.5.5 0 010-1h1a.5.5 0 010 1h-1zM16.5 9.5a.5.5 0 010-1h1a.5.5 0 010 1h-1zM9.5 2.5a.5.5 0 011 0v1a.5.5 0 01-1 0v-1zM9.5 16.5a.5.5 0 011 0v1a.5.5 0 01-1 0v-1zM4.22 4.22a.5.5 0 01.707 0l.707.707a.5.5 0 01-.707.707l-.707-.707a.5.5 0 010-.707zM14.364 14.364a.5.5 0 01.707 0l.707.707a.5.5 0 01-.707.707l-.707-.707a.5.5 0 010-.707zM15.07 4.929a.5.5 0 010 .707l-.707.707a.5.5 0 01-.707-.707l.707-.707a.5.5 0 01.707 0zM4.929 15.071a.5.5 0 010 .707l-.707.707a.5.5 0 01-.707-.707l.707-.707a.5.5 0 01.707 0z" clipRule="evenodd" />
    </svg>
)

export const Header: React.FC = () => {
  return (
    <header className="text-center py-6 md:py-8 border-b border-gray-800 bg-gray-950/70 backdrop-blur-sm sticky top-0 z-20">
      <h1 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-300 tracking-tight">
        <SparkleIcon/>
        AI Outreach Generator
      </h1>
      <p className="mt-2 text-md text-gray-400">
        Craft personalized messages that stand out and get replies.
      </p>
    </header>
  );
};