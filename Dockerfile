# syntax=docker/dockerfile:1

# Multi-stage build for AnythingLLM deployment
# Optimized for both local Docker and Hugging Face Spaces deployment

# Build stage
FROM node:18-alpine AS builder

# Install system dependencies for building
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    bash \
    git \
    curl \
    && rm -rf /var/cache/apk/*

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./
COPY yarn.lock* ./

# Install dependencies
RUN npm install --production

# Copy application source
COPY . .

# Build the application (if needed)
RUN npm run build || echo "No build script found, skipping..."

# Production stage
FROM node:18-alpine AS production

# Install runtime dependencies and security updates
RUN apk add --no-cache \
    bash \
    curl \
    git \
    python3 \
    py3-pip \
    sqlite \
    shadow \
    && rm -rf /var/cache/apk/*

# Create user with proper fallback handling
RUN if ! getent group 1000; then addgroup -g 1000 user; fi \
    && if ! getent passwd 1000; then adduser -D -s /bin/bash -u 1000 -G $(getent group 1000 | cut -d: -f1) user; fi

# Create application directory
WORKDIR /app

# Set up proper permissions for Hugging Face Spaces compatibility
RUN chown -R 1000:1000 /app

# Copy built application from builder stage
COPY --from=builder --chown=1000:1000 /app ./

# Switch to non-root user for security (required for HF Spaces)
USER 1000

# Set environment variables for Hugging Face Spaces compatibility
ENV HOME=/home/user \
    PATH=/home/user/.local/bin:$PATH \
    NODE_ENV=production \
    SERVER_PORT=7860 \
    STORAGE_DIR=/app/storage \
    VECTOR_DB_DIR=/app/vector-cache

# Create necessary directories with proper permissions
RUN mkdir -p $STORAGE_DIR $VECTOR_DB_DIR

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:7860/api/v1/system/health || exit 1

# Expose the port (7860 is default for Hugging Face Spaces)
EXPOSE 7860

# Set the startup command
CMD ["npm", "start"]
