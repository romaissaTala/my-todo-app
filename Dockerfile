# Stage 1: Build stage - CHANGE TO NODE 20 or 22
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./
COPY package-lock.json ./

# Install ALL dependencies (including dev dependencies for build)
RUN npm ci

# Copy source code
COPY . .

# Build the Next.js application
RUN npm run build

# Stage 2: Production stage - CHANGE TO NODE 20 or 22
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy built assets from builder stage
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/package-lock.json ./

# Install ONLY production dependencies
RUN npm ci --omit=dev

# Copy your custom files (lib and models)
COPY --from=builder /app/lib ./lib
COPY --from=builder /app/models ./models

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Expose port 3000
EXPOSE 3000

# Start the application
CMD ["npm", "start"]