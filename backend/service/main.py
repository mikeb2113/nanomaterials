from fastapi import FastAPI, HTTPException, status, Path
from typing import Optional
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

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

class LocalFileLocation(Path):
	path: string

@app.post("/acceptLink")
async def receive_local_file(payload: LocalFileLocation):
	return{
		"status": "received",
		"path": payload.path
	}

if __name__=='__main__':
	import uvicorn
	uvicorn.run(app,host="128.0.0.0",port=8000)