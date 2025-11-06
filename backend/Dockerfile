# Use official Node.js LTS image
FROM node:20

# Set working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the backend code
COPY . .

# Expose the port your backend uses
EXPOSE 5174

# Command to run your backend
CMD ["node", "index.js"]
