FROM ubuntu:latest
LABEL authors="ricar"

ENTRYPOINT ["top", "-b"]# --- ESTÁGIO 1: Build ---
                        FROM node:20-alpine AS build

                        # Define o diretório de trabalho
                        WORKDIR /app

                        # Copia apenas os arquivos de dependências primeiro (otimiza o cache do Docker)
                        COPY package*.json ./

                        # Instala as dependências
                        RUN npm install

                        # Copia todo o restante do projeto para dentro do container
                        COPY . .

                        # Executa o build do projeto (gera a pasta /dist)
                        # O comando 'npm run build' executa o tsc (TypeScript) e o vite build
                        RUN npm run build

                        # --- ESTÁGIO 2: Servidor (Produção) ---
                        FROM nginx:alpine

                        # Copia os arquivos gerados no estágio de build para a pasta padrão do Nginx
                        # No Vite, o resultado vai para a pasta /dist
                        COPY --from=build /app/dist /usr/share/nginx/html

                        # Expõe a porta 80 (padrão para web)
                        EXPOSE 80

                        # Inicia o Nginx
                        CMD ["nginx", "-g", "daemon off;"]