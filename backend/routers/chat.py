from fastapi import APIRouter, HTTPException
from langchain_ollama import ChatOllama
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage
import schemas

router = APIRouter(
    prefix="/api/chat",
    tags=["Chat"]
)

llm = ChatOllama(model="gemma3:1b", temperature=0.7)

system_prompt = SystemMessage(
    content="You are a helpful healthcare assistant. Answer the user's questions about their symptoms and provide guidance. Always include a disclaimer that you are not a doctor and they should consult a real medical professional for emergencies."
)

@router.post("/", response_model=dict)
def chat_with_ai(request: schemas.ChatRequest):
    messages = [system_prompt]
    
    # Reconstruct history
    for msg in request.history:
        # Front-end structure: { role: 'user'|'model', parts: [{text: string}] }
        text_content = msg.parts[0]["text"] if msg.parts else ""
        if msg.role == "user":
            messages.append(HumanMessage(content=text_content))
        elif msg.role == "model":
            messages.append(AIMessage(content=text_content))
            
    # Add new message
    messages.append(HumanMessage(content=request.message))
    
    try:
        response = llm.invoke(messages)
        return {"text": response.content}
    except Exception as e:
        print(f"Error in chat with Ollama: {e}")
        raise HTTPException(status_code=500, detail="Chat service is unavailable.")
