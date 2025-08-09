# ---------- Build ----------
FROM node:20 AS build
WORKDIR /app

# Install deps
COPY package*.json ./
RUN npm ci

# Build Angular
COPY . .
# Uses Angular's default output (dist/issue-tracker-frontend/browser)
RUN npm run build -- --configuration=production

# ---------- Serve ----------
FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Nginx config (proxy /api to backend)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built app (the actual files live in the "browser" subfolder)
COPY --from=build /app/dist/issue-tracker-frontend/browser/ /usr/share/nginx/html

EXPOSE 80
