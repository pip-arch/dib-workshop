import httpx
from typing import Optional

class OpenRouterClient:
    def __init__(self, api_key: str, base_url: str = "https://openrouter.ai/api/v1"):
        self.api_key = api_key
        self.base_url = base_url
        self.headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

    async def query_llm(self, prompt: str, context: Optional[str] = None, model: str = "openai/gpt-3.5-turbo") -> str:
        url = f"{self.base_url}/chat/completions"
        messages = []
        if context:
            messages.append({"role": "system", "content": context})
        messages.append({"role": "user", "content": prompt})
        payload = {
            "model": model,
            "messages": messages
        }
        # Increase timeout to 60 seconds for LLM calls, especially for GPT-4
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(url, headers=self.headers, json=payload)
            response.raise_for_status()
            data = response.json()
            # OpenRouter returns choices[0].message.content
            return data["choices"][0]["message"]["content"]
