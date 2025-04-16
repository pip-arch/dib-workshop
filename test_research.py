import httpx
import asyncio
import json

async def test_research_pipeline():
    url = "http://127.0.0.1:8080/api/v1/research"
    payload = {
        "query": "What are the key advancements in quantum computing in the last 5 years?",
        "max_sources": 3
    }
    
    # Increase timeout to 120 seconds for research pipeline
    async with httpx.AsyncClient(timeout=120.0) as client:
        print("Sending research query with web search integration...")
        print(f"Query: {payload['query']}")
        response = await client.post(url, json=payload)
        
        if response.status_code == 200:
            result = response.json()
            print("\n--- RESEARCH RESULTS ---")
            print(f"Status: {response.status_code}")
            
            # Print the main research result
            print("\n--- SYNTHESIS ---")
            print(result["result"])
            
            # Print metadata about the analysis
            print("\n--- ANALYSIS ---")
            print("Key concepts:", result["metadata"]["analysis"]["key_concepts"])
            print("Sub-questions:")
            for q in result["metadata"]["analysis"]["sub_questions"]:
                print(f"- {q}")
            
            # Print information about sources
            print("\n--- SOURCES ---")
            for i, source in enumerate(result["metadata"]["sources"]):
                print(f"Source {i+1}: {source['title']}")
                print(f"  URL: {source.get('url', 'N/A')}")
                print(f"  Relevance: {source.get('relevance', 'N/A')}")
                print(f"  Source type: {source.get('source', 'N/A')}")
                print()
        else:
            print(f"Error: {response.status_code}")
            print(response.text)

if __name__ == "__main__":
    asyncio.run(test_research_pipeline()) 