'use client';

import { useState } from 'react';
import { ResearchResponse } from '@/lib/api';

interface ResearchResultsProps {
  results: ResearchResponse | null;
}

export default function ResearchResults({ results }: ResearchResultsProps) {
  const [activeTab, setActiveTab] = useState<'synthesis' | 'analysis' | 'sources'>('synthesis');

  if (!results) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b">
        <button
          className={`flex-1 py-4 px-6 text-center font-medium ${
            activeTab === 'synthesis' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'
          }`}
          onClick={() => setActiveTab('synthesis')}
        >
          Synthesis
        </button>
        <button
          className={`flex-1 py-4 px-6 text-center font-medium ${
            activeTab === 'analysis' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'
          }`}
          onClick={() => setActiveTab('analysis')}
        >
          Analysis
        </button>
        <button
          className={`flex-1 py-4 px-6 text-center font-medium ${
            activeTab === 'sources' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'
          }`}
          onClick={() => setActiveTab('sources')}
        >
          Sources
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'synthesis' && (
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold mb-4">Research Synthesis</h2>
            <div className="whitespace-pre-wrap">
              {results.result}
            </div>
          </div>
        )}

        {activeTab === 'analysis' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Research Analysis</h2>
            
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Key Concepts</h3>
              <div className="flex flex-wrap gap-2">
                {results.metadata.analysis.key_concepts.map((concept, index) => (
                  <span 
                    key={index} 
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Sub-Questions</h3>
              <ul className="list-disc pl-5 space-y-2">
                {results.metadata.analysis.sub_questions.map((question, index) => (
                  <li key={index} className="text-gray-700">{question}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Information Types</h3>
              <div className="flex flex-wrap gap-2">
                {results.metadata.analysis.information_types.map((type, index) => (
                  <span 
                    key={index} 
                    className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sources' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Sources ({results.metadata.sources.length})</h2>
            <div className="space-y-6">
              {results.metadata.sources.map((source, index) => (
                <div key={index} className="border rounded-lg p-4 bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-blue-800">{source.title}</h3>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      Relevance: {Math.round(source.relevance * 100)}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">
                    Source: {source.source} | 
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="ml-1 text-blue-600 hover:underline">
                      {source.url}
                    </a>
                  </p>
                  <div className="text-gray-700 text-sm max-h-40 overflow-y-auto p-3 bg-white rounded border">
                    {source.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 