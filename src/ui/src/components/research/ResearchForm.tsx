'use client';

import { useState } from 'react';
import { ResearchRequest } from '@/lib/api';

interface ResearchFormProps {
  onSubmit: (request: ResearchRequest) => void;
  isLoading: boolean;
}

export default function ResearchForm({ onSubmit, isLoading }: ResearchFormProps) {
  const [query, setQuery] = useState<string>('');
  const [maxSources, setMaxSources] = useState<number>(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    onSubmit({
      query: query.trim(),
      max_sources: maxSources
    });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto">
      <div className="mb-6">
        <label 
          htmlFor="query" 
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Research Query
        </label>
        <textarea
          id="query"
          rows={4}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter your research question (e.g., What are the impacts of quantum computing on cybersecurity?)"
          className="w-full p-4 border-2 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors shadow-sm"
          disabled={isLoading}
        />
      </div>

      <div className="mb-6">
        <label 
          htmlFor="maxSources" 
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Maximum Sources: {maxSources}
        </label>
        <input
          type="range"
          id="maxSources"
          min={3}
          max={10}
          value={maxSources}
          onChange={(e) => setMaxSources(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          disabled={isLoading}
        />
      </div>

      <div className="flex justify-center">
        <button
          type="submit"
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors font-medium text-lg shadow-md"
          disabled={isLoading || !query.trim()}
        >
          {isLoading ? (
            <div className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Researching...
            </div>
          ) : (
            "Conduct Research"
          )}
        </button>
      </div>
    </form>
  );
} 