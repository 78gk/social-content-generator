
import React, { useState, useCallback } from 'react';
import { generateSocialContent } from './services/geminiService';
import type { Tone, GeneratedContent } from './types';
import ToneSelector from './components/ToneSelector';
import SocialPostCard from './components/SocialPostCard';
import Loader from './components/Loader';
import { SparklesIcon } from './components/Icon';

const App: React.FC = () => {
  const [idea, setIdea] = useState<string>('');
  const [tone, setTone] = useState<Tone>('Professional');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!idea.trim()) {
      setError('Please enter an idea to generate content.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setGeneratedContent(null);
    try {
      const content = await generateSocialContent(idea, tone);
      setGeneratedContent(content);
    } catch (err) {
      console.error(err);
      setError('Failed to generate content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [idea, tone]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-purple mb-2">
            AI Social Content Generator
          </h1>
          <p className="text-lg md:text-xl text-gray-400">
            Turn one idea into tailored posts for all your social platforms.
          </p>
        </header>

        <main className="max-w-3xl mx-auto">
          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-700 animate-slide-up">
            <div className="space-y-6">
              <div>
                <label htmlFor="idea" className="block text-sm font-medium text-gray-300 mb-2">
                  1. Enter your content idea
                </label>
                <textarea
                  id="idea"
                  rows={4}
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  className="w-full bg-gray-900/70 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-brand-blue focus:outline-none transition duration-200 placeholder-gray-500"
                  placeholder="e.g., Launching a new productivity app next month..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  2. Select a tone
                </label>
                <ToneSelector selectedTone={tone} onSelectTone={setTone} />
              </div>

              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-blue to-brand-purple text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader />
                    Generating...
                  </>
                ) : (
                  <>
                    <SparklesIcon />
                    Generate Content
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-8 text-center bg-red-900/50 text-red-300 p-4 rounded-lg animate-fade-in">
              {error}
            </div>
          )}

          <div className="mt-12 space-y-8">
            {isLoading && (
               <div className="text-center text-gray-400 animate-fade-in">
                 <p className="mb-2">AI is crafting your posts...</p>
                 <p className="text-sm">This may take a moment, especially for image generation.</p>
               </div>
            )}
            {generatedContent && (
              <>
                <SocialPostCard platform="LinkedIn" content={generatedContent.linkedin} />
                <SocialPostCard platform="Twitter" content={generatedContent.twitter} />
                <SocialPostCard platform="Instagram" content={generatedContent.instagram} />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;

