'use client';

import { useState } from 'react';
import ResearchForm from '@/components/research/ResearchForm';
import ResearchResults from '@/components/research/ResearchResults';
import { ResearchRequest, ResearchResponse, apiClient } from '@/lib/api';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ResearchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleResearchSubmit(request: ResearchRequest) {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.researchQuery(request);
      setResults(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setResults(null);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Deep AI Researcher</h1>
          <p className="text-xl text-gray-600">
            Conduct in-depth research with AI assistance
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Research Query</h2>
          <ResearchForm onSubmit={handleResearchSubmit} isLoading={isLoading} />
        </div>
        
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-10 rounded-md shadow">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Error conducting research
                </h3>
                <p className="text-sm text-red-700 mt-1">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}
        
        {isLoading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-lg text-gray-600">Conducting deep research...</p>
            <p className="text-sm text-gray-500 mt-2">This may take up to a minute for complex queries</p>
          </div>
        )}

        {!isLoading && results && <ResearchResults results={results} />}
      </div>
    </main>
  );
}
