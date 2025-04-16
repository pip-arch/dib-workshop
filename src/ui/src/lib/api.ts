/**
 * API client for the Deep AI Researcher backend
 */

// Default API URL - can be overridden by environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

// Types for API requests and responses
export interface LLMQueryRequest {
  query: string;
  context?: string;
  model?: string;
}

export interface ResearchRequest {
  query: string;
  max_sources?: number;
}

export interface LLMQueryResponse {
  result: string;
  metadata: Record<string, any>;
}

export interface ResearchResponse {
  result: string;
  metadata: {
    analysis: {
      key_concepts: string[];
      sub_questions: string[];
      information_types: string[];
    };
    sources: Array<{
      title: string;
      content: string;
      url: string;
      source: string;
      relevance: number;
    }>;
  };
}

/**
 * API client for interacting with the backend
 */
export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Simple LLM query - direct interaction with the language model
   */
  async llmQuery(request: LLMQueryRequest): Promise<LLMQueryResponse> {
    const response = await fetch(`${this.baseUrl}/llm/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Deep research query - uses the full research pipeline
   */
  async researchQuery(request: ResearchRequest): Promise<ResearchResponse> {
    const response = await fetch(`${this.baseUrl}/research`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }
}

// Create a default instance
export const apiClient = new ApiClient(); 