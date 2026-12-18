from fastapi import FastAPI, HTTPException, status, Path, Request, UploadFile, Depends, File
from typing import Optional
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path as FilePath
from pathlib import PureWindowsPath
import os
import aiofiles
import uuid


app = FastAPI()

origins = [
"http://localhost:3000",
"http://localhost:8000",
"http://localhost:5432",
"http://localhost:5431"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],  # Allows all HTTP methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"],  # Allows all headers
)

#Root URL
@app.get("/")
def root():
	return{"message":"I am alive!"}

#Check run status of server
@app.get("/health")
def health():
    return {"status": "healthy"}

class AddressPost(BaseModel):
	FileName: str
	FileDesc: str = "An input file"
	FileType: Optional[str] = None

#Take a local address (for a file) as an input
UPLOAD_DIR = "uploads"

# Ensure the upload directory exists
os.makedirs(UPLOAD_DIR, exist_ok=True)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

CHUNK_SIZE = 1024 * 1024  # 1 MB
MAX_FILE_SIZE = 100 * 1024 * 1024  # 100 MB per image

@app.post("/upload-multiple/simple")
async def upload_simple(files: list[UploadFile] = File(...)):

    uploaded = []

    for file in files:

        # Validate file type
        if file.content_type not in {"image/jpeg", "image/png"}:
            await file.close()
            raise HTTPException(
                status_code=415,
                detail=f"Unsupported file type: {file.filename}"
            )

        # Generate unique filename
        original_name = file.filename or "unnamed"
        extension = os.path.splitext(
            original_name.replace("\\", "/")
        )[1].lower()

        secure_filename = f"{uuid.uuid4()}{extension}"

        file_path = os.path.join(UPLOAD_DIR, secure_filename)
        temp_path = file_path + ".part"

        total_size = 0

        try:
            # Stream file to disk in chunks
            async with aiofiles.open(temp_path, "wb") as out_file:

                while True:
                    chunk = await file.read(CHUNK_SIZE)

                    if not chunk:
                        break

                    total_size += len(chunk)

                    if total_size > MAX_FILE_SIZE:
                        raise HTTPException(
                            status_code=413,
                            detail=f"File too large: {original_name}"
                        )

                    await out_file.write(chunk)

            # Rename temporary file after successful write
            os.replace(temp_path, file_path)

            uploaded.append({
                "original_filename": original_name,
                "stored_filename": secure_filename,
                "content_type": file.content_type,
                "filesize": total_size,
                "status": "success"
            })

        except HTTPException:
            if os.path.exists(temp_path):
                os.remove(temp_path)
            raise

        except OSError as e:
            if os.path.exists(temp_path):
                os.remove(temp_path)

            raise HTTPException(
                status_code=500,
                detail=f"Error saving {original_name}: {str(e)}"
            )

        finally:
            await file.close()

    return {
        "count": len(uploaded),
        "uploaded": uploaded
    }

if __name__=='__main__':
	import uvicorn
	uvicorn.run(app,host="128.0.0.0",port=8000)