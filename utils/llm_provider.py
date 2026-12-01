import os
from langchain_mistralai import ChatMistralAI
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_ollama import ChatOllama
from dotenv import load_dotenv

load_dotenv()

def get_llm(provider: str, model_name: str, temperature: float):
    """Instantiate a LangChain LLM based on the chosen provider.

    Supported providers:
    - "mistral"
    - "gemini"
    - "ollama"
    """
    if provider == "mistral":
        return ChatMistralAI(model=model_name, temperature=temperature, api_key=os.getenv("MISTRAL_API_KEY"))
    elif provider == "gemini":
        return ChatGoogleGenerativeAI(model=model_name, temperature=temperature, api_key=os.getenv("GOOGLE_API_KEY"))
    elif provider == "ollama":
        return ChatOllama(model=model_name, temperature=temperature)
    else:
        raise ValueError(f"Unknown LLM provider: {provider}")

def ensure_llm_env(provider: str) -> None:
    """Validate required environment variables for the given LLM provider.
    Raises a RuntimeError with a clear message if a variable is missing.
    """
    if provider == "mistral" and not os.getenv("MISTRAL_API_KEY"):
        raise RuntimeError("MISTRAL_API_KEY is required for the Mistral provider.")
    if provider == "gemini" and not os.getenv("GOOGLE_API_KEY"):
        raise RuntimeError("GOOGLE_API_KEY is required for the Gemini provider.")
    # Ollama runs locally and does not need a key.

# Debug prints (can be removed in production)
print("GOOGLE_API_KEY =", os.getenv("GOOGLE_API_KEY"))