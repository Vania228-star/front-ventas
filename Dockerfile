# --- Etapa de Compilación (Build stage) ---
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# --- Etapa de Producción Real con Nginx ---
FROM nginx:1.25-alpine AS production

# Copiamos los archivos estáticos compilados desde la etapa anterior al directorio de Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Exponemos el puerto estándar de HTTP
EXPOSE 80

# Healthcheck nativo usando wget (Alpine ya lo incluye, no hay que instalar nada)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:80/ || exit 1

# Nginx corre en primer plano automáticamente por defecto
CMD ["nginx", "-g", "daemon off;"]