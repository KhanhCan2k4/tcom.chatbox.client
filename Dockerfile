# Use a lightweight Node.js base image
ARG NODE_VERSION=20.18.3-alpine
FROM node:${NODE_VERSION} AS base

# Set working directory inside the container
WORKDIR /app

# Copy package.json first for caching
COPY package.json ./

# Ensure the correct permissions for the non-root user
RUN chown -R node:node /app

# Switch to the node user BEFORE installing dependencies
USER node

# RUN npm install
RUN npm i

# Copy the entire project (after dependencies for better caching)
COPY --chown=node:node . .


# production
FROM base AS production

# Install only production dependencies
RUN npm ci --omit=dev

# Build the Next.js application
RUN npm run build

# Start the application
CMD ["npm", "start"]