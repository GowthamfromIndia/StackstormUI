FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (use install instead of ci to avoid lock file issues)
RUN npm install

# Copy source code
COPY . .

EXPOSE 3000

# Start React app
CMD ["npm", "start"]