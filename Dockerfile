# =============================================
# Great Debaters INPT - Node.js Application
# =============================================
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files first for better Docker cache
COPY package.json package-lock.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source code
COPY server.js ./
COPY HTML/ ./HTML/
COPY CSS/ ./CSS/
COPY JAVASCRIPT/ ./JAVASCRIPT/
COPY images/ ./images/

# Expose the application port
EXPOSE 5000

# Start the application
CMD ["node", "server.js"]
