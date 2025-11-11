import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { OutputDisplay } from './components/OutputDisplay';
import { Header } from './components/Header';
import { generateOutreachMessages, refineMessageText } from './services/geminiService';
import { type FormData, type OutreachResult, type MessageType } from './types';

const App: React.FC = () => {
  const [outreachResults, setOutreachResults] = useState<OutreachResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (formData: FormData) => {
    setIsLoading(true);
    setError(null);
    setOutreachResults([]);

    try {
      const results = await generateOutreachMessages(formData);
      setOutreachResults(results);
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating messages. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefineMessage = async (resultIndex: number, messageType: MessageType, instruction: string) => {
    try {
      const currentResult = outreachResults[resultIndex];
      const originalMessage = currentResult[messageType];
      
      const originalText = typeof originalMessage === 'string' 
        ? originalMessage 
        : `Subject: ${originalMessage.subject}\n\n${originalMessage.body}`;

      const refinedText = await refineMessageText(originalText, instruction);

      const newResults = [...outreachResults];
      const resultToUpdate = { ...newResults[resultIndex] };

      if (messageType === 'email') {
          const [subjectLine, ...bodyParts] = refinedText.split('\n\n');
          const subject = subjectLine.replace('Subject: ', '').trim();
          const body = bodyParts.join('\n\n').trim();
          resultToUpdate.email = { subject, body };
      } else {
        resultToUpdate[messageType] = refinedText;
      }

      newResults[resultIndex] = resultToUpdate;
      setOutreachResults(newResults);

    } catch (e) {
      console.error(e);
      // Optionally set an error state to show in the UI
      alert('Sorry, there was an error refining the message.');
    }
  };


  return (
    <div className="min-h-screen bg-gray-950 font-sans text-gray-300">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          <div className="xl:col-span-2 xl:sticky xl:top-8 xl:self-start">
            <InputForm onGenerate={handleGenerate} isLoading={isLoading} />
          </div>
          <div className="xl:col-span-3 mt-8 xl:mt-0">
            <OutputDisplay 
              results={outreachResults} 
              isLoading={isLoading} 
              error={error}
              onRefine={handleRefineMessage}
            />
          </div>
        </div>
      </main>
      <footer className="text-center py-8 text-gray-500 text-sm">
        <p>Powered by Gemini. Designed to help you make a great first impression.</p>
      </footer>
    </div>
  );
};

export default App;