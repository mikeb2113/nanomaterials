
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy application source
COPY . .

# Expose Next.js port
EXPOSE 3000

# Start Next.js development server
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]
