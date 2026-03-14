# Use Node.js as the base image
FROM node:18

# Install system dependencies for 'canvas' and 'face-api.js'
RUN apt-get update && apt-get install -y \
    libcairo2-dev \
    libjpeg-dev \
    libpango1.0-dev \
    libgif-dev \
    build-essential \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Create app directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy the rest of the application code
COPY . .

# Expose the port (Render provides this via environment variable)
EXPOSE 5000

# Start the application
CMD [ "node", "server.js" ]
