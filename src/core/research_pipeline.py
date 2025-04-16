from typing import Dict, List, Optional, Any
from src.core.openrouter_client import OpenRouterClient
from src.core.web_search import WebSearchClient
import logging
import json

logger = logging.getLogger(__name__)

class ResearchPipeline:
    """
    Coordinates the research process through multiple stages:
    1. Query Analysis: Interpret and expand the user's research query
    2. Information Retrieval: Gather relevant information from various sources
    3. Knowledge Synthesis: Combine information into a coherent research output
    """
    
    def __init__(self, openrouter_client: OpenRouterClient, web_search_client: Optional[WebSearchClient] = None):
        self.openrouter_client = openrouter_client
        self.web_search_client = web_search_client or WebSearchClient()
    
    async def analyze_query(self, query: str) -> Dict[str, Any]:
        """
        Analyze the user's research query to:
        - Identify key concepts and entities
        - Formulate sub-questions
        - Determine relevant information sources
        """
        system_prompt = """
        You are an expert research planner. Given a research query, your task is to:
        1. Identify the key concepts, entities, and relationships in the query
        2. Break down the query into 3-5 focused sub-questions
        3. Determine what types of information would best answer these questions
        
        Respond with a structured analysis in JSON format with these keys:
        - key_concepts: List of main concepts in the query
        - sub_questions: List of more specific questions to research
        - information_types: Types of information needed (academic papers, statistics, etc.)
        """
        
        try:
            response = await self.openrouter_client.query_llm(
                prompt=query,
                context=system_prompt,
                model="openai/gpt-4"  # Using GPT-4 for better analysis
            )
            
            try:
                # Try to parse the JSON response
                analysis = json.loads(response)
                return analysis
            except json.JSONDecodeError:
                # If the response is not valid JSON, log the error and use fallback
                logger.error(f"Failed to parse analysis response as JSON: {response}")
                
                # Try to run a second attempt with clearer instructions
                retry_prompt = """
                You must respond with ONLY a valid JSON object that has these fields:
                {
                  "key_concepts": ["concept1", "concept2", ...],
                  "sub_questions": ["question1", "question2", ...],
                  "information_types": ["type1", "type2", ...]
                }
                
                Original query: """ + query
                
                try:
                    response = await self.openrouter_client.query_llm(
                        prompt=retry_prompt,
                        context=system_prompt,
                        model="openai/gpt-4"
                    )
                    return json.loads(response)
                except (json.JSONDecodeError, Exception) as e:
                    logger.error(f"Second attempt to parse JSON failed: {e}")
                    # Fall back to a default analysis structure
                    return {
                        "key_concepts": [query],
                        "sub_questions": [
                            f"What are the main aspects of {query}?",
                            f"What are recent developments in {query}?",
                            f"What are key challenges related to {query}?"
                        ],
                        "information_types": ["web_search", "academic_papers", "expert_opinions"]
                    }
        except Exception as e:
            logger.error(f"Error analyzing query: {str(e)}")
            raise
    
    async def retrieve_information(self, query: str, analysis: Dict[str, Any], max_sources: int = 5) -> List[Dict[str, Any]]:
        """
        Gather information from various sources based on the query analysis.
        Uses web search as the primary source of information.
        """
        sources = []
        
        # Create search queries from key concepts and sub-questions
        search_queries = []
        
        # Add the original query
        search_queries.append(query)
        
        # Add key concepts if they differ from the original query
        for concept in analysis["key_concepts"]:
            if concept.lower() != query.lower():
                search_queries.append(concept)
        
        # Add sub-questions
        for question in analysis["sub_questions"]:
            search_queries.append(question)
        
        # Keep unique queries and limit to a reasonable number
        search_queries = list(set(search_queries))[:3]
        
        # Perform web searches for each query
        for search_query in search_queries:
            try:
                # Limit sources per query to avoid overwhelming the system
                results_per_query = max(1, max_sources // len(search_queries))
                
                logger.info(f"Searching for: {search_query}")
                search_results = await self.web_search_client.search_and_extract(
                    query=search_query,
                    num_results=results_per_query
                )
                
                sources.extend(search_results)
                
                # If we have enough sources, stop searching
                if len(sources) >= max_sources:
                    break
                    
            except Exception as e:
                logger.error(f"Error searching for {search_query}: {str(e)}")
                # Continue with other queries even if one fails
        
        # If web search failed completely, use placeholder data
        if not sources:
            logger.warning("Web search failed, using placeholder data")
            for concept in analysis["key_concepts"]:
                sources.append({
                    "title": f"Information about {concept}",
                    "content": f"This is placeholder content about {concept}",
                    "url": "placeholder",
                    "source": "simulated source",
                    "relevance": 0.8
                })
        
        # Sort by relevance and limit to max_sources
        sources = sorted(sources, key=lambda x: x.get("relevance", 0), reverse=True)[:max_sources]
        
        return sources
    
    async def synthesize_knowledge(self, query: str, analysis: Dict[str, Any], 
                                  sources: List[Dict[str, Any]]) -> str:
        """
        Combine information from multiple sources into a coherent response.
        """
        system_prompt = """
        You are an expert research assistant synthesizing information from multiple sources.
        Create a comprehensive, well-structured response that:
        1. Directly addresses the original research query
        2. Organizes information logically
        3. Cites sources appropriately
        4. Identifies connections and contradictions between sources
        5. Maintains objectivity while providing nuanced analysis
        """
        
        # Prepare context with sources
        sources_text = "\n\n".join([
            f"SOURCE {i+1}: {source['title']}\nURL: {source.get('url', 'N/A')}\n\n{source['content']}" 
            for i, source in enumerate(sources)
        ])
        
        context = f"{system_prompt}\n\nORIGINAL QUERY: {query}\n\nSOURCES:\n{sources_text}"
        
        try:
            result = await self.openrouter_client.query_llm(
                prompt="Synthesize the following information into a comprehensive research response.",
                context=context,
                model="openai/gpt-4"  # Using GPT-4 for better synthesis
            )
            return result
        except Exception as e:
            logger.error(f"Error synthesizing knowledge: {str(e)}")
            raise
    
    async def conduct_research(self, query: str, max_sources: int = 5) -> Dict[str, Any]:
        """
        Execute the full research pipeline from query to final output.
        """
        try:
            # 1. Analyze the query
            analysis = await self.analyze_query(query)
            
            # 2. Retrieve information
            sources = await self.retrieve_information(query, analysis, max_sources)
            
            # 3. Synthesize knowledge
            synthesis = await self.synthesize_knowledge(query, analysis, sources)
            
            # Return the final research result with metadata
            return {
                "result": synthesis,
                "metadata": {
                    "analysis": analysis,
                    "sources": sources
                }
            }
        except Exception as e:
            logger.error(f"Error in research pipeline: {str(e)}")
            raise 