from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Any, Dict, Optional, List
import os
import asyncio
from fastapi import Depends
from src.core.openrouter_client import OpenRouterClient
from src.core.research_pipeline import ResearchPipeline
from src.core.web_search import WebSearchClient

router = APIRouter()

class LLMQueryRequest(BaseModel):
    query: str
    context: Optional[str] = None
    model: Optional[str] = None

class LLMQueryResponse(BaseModel):
    result: str
    metadata: Dict[str, Any] = {}

class ResearchRequest(BaseModel):
    query: str
    max_sources: Optional[int] = 5

class ResearchResponse(BaseModel):
    result: str
    metadata: Dict[str, Any] = {}
    
def get_openrouter_client() -> OpenRouterClient:
    api_key = os.getenv("OPENROUTER_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="OpenRouter API key not configured.")
    return OpenRouterClient(api_key)

def get_web_search_client() -> WebSearchClient:
    return WebSearchClient()

def get_research_pipeline(
    llm_client: OpenRouterClient = Depends(get_openrouter_client),
    web_client: WebSearchClient = Depends(get_web_search_client)
) -> ResearchPipeline:
    return ResearchPipeline(llm_client, web_client)

@router.post("/llm/query", response_model=LLMQueryResponse)
async def llm_query(request: LLMQueryRequest, client: OpenRouterClient = Depends(get_openrouter_client)):
    try:
        result = await client.query_llm(
            prompt=request.query,
            context=request.context,
            model=request.model or "openai/gpt-3.5-turbo"
        )
        return LLMQueryResponse(result=result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"OpenRouter error: {str(e)}")

@router.post("/research", response_model=ResearchResponse)
async def conduct_research(
    request: ResearchRequest, 
    pipeline: ResearchPipeline = Depends(get_research_pipeline)
):
    """
    Conduct deep research on a given query using the research pipeline.
    This endpoint analyzes the query, retrieves information from multiple sources,
    and synthesizes the results into a comprehensive answer.
    """
    try:
        result = await pipeline.conduct_research(
            query=request.query,
            max_sources=request.max_sources
        )
        return ResearchResponse(
            result=result["result"],
            metadata=result["metadata"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Research pipeline error: {str(e)}")
