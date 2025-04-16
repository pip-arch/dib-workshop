import httpx
import asyncio
import json

async def test_openrouter():
    url = "http://localhost:8000/api/v1/llm/query"
    payload = {
        "query": "What are three key features of a good AI research assistant?",
        "context": "You are a helpful AI research assistant. Keep your response concise."
    }
    
    async with httpx.AsyncClient() as client:
        print("Sending request to OpenRouter...")
        response = await client.post(url, json=payload)
        
        if response.status_code == 200:
            result = response.json()
            print("\nAPI Response:")
            print(f"Status: {response.status_code}")
            print(f"Result: {result['result']}")
        else:
            print(f"Error: {response.status_code}")
            print(response.text)

if __name__ == "__main__":
    asyncio.run(test_openrouter()) 