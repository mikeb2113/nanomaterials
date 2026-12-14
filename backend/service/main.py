from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
	return{"message":"I am alive!"}

@app.get("/health")
def health():
    return {"status": "healthy"}

if __name__=='__main__':
	import uvicorn
	uvicorn.run(app,host="128.0.0.0",port=8000)