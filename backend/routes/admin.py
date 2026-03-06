from fastapi import APIRouter, UploadFile
from services.embedding_service import embed_text
from services.vector_service import add_document
import uuid

router = APIRouter()

@router.post("/upload")
async def upload_faq(file: UploadFile):

    content = await file.read()

    text = content.decode()

    faqs = text.split("\n\n")

    for faq in faqs:

        embedding = embed_text(faq)

        add_document(
            str(uuid.uuid4()),
            faq,
            embedding
        )

    return {"status":"uploaded"}