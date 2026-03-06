import chromadb
from config import VECTOR_DB_DIR

client = chromadb.PersistentClient(path=VECTOR_DB_DIR)

collection = client.get_or_create_collection("faq_collection")


def add_document(id, text, embedding):

    collection.add(
        ids=[id],
        documents=[text],
        embeddings=[embedding]
    )


def search(query_embedding, k=3):

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=k
    )

    return results