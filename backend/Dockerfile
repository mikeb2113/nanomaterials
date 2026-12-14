# 1. Specify a lightweight base image for your runtime
FROM python:3.12-slim

# 2. Set the working directory inside the container
WORKDIR /service

# 3. Copy dependency files first to leverage Docker's layer caching
COPY requirements.txt .

# 4. Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy the rest of your application code
COPY . .

# 6. Document the port your app listens on
EXPOSE 8000

# 7. Define the command to start your app
CMD ["uvicorn", "service.main:app", "--host", "0.0.0.0", "--port", "8000"]