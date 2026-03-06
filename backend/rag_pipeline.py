from services.embedding_service import embed_text
from services.vector_service import search
from ollama import chat
import json
import os

def query_rag(question):

    q_embedding = embed_text(question)

    results = search(q_embedding)

    documents = results["documents"][0]

    if len(documents) == 0:

        save_new_question(question)

        response = llm_generate(question)

        return {
            "answer": response,
            "source": "LLM"
        }

    context = "\n".join(documents)

    prompt = f"""
Answer using the FAQ context.

Context:
{context}

Question:
{question}
"""

    answer = llm_generate(prompt)

    return {
        "answer": answer,
        "source": "FAQ"
    }


def llm_generate(prompt):

    response = chat(
        model="mistral",
        messages=[{"role":"user","content":prompt}]
    )

    return response["message"]["content"]


def save_new_question(question):

    file="data/new_questions.json"

    if not os.path.exists(file):

        with open(file,"w") as f:
            json.dump([],f)

    with open(file,"r") as f:
        data=json.load(f)

    data.append(question)

    with open(file,"w") as f:
        json.dump(data,f)