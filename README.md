# 🍽️ Cardápio Digital - Full Stack Docker

Este projeto é um sistema de cardápio digital composto por um Frontend em React (Vite + TypeScript), um Backend em Java (Spring Boot) e um banco de dados PostgreSQL. Toda a infraestrutura é gerenciada via Docker.

---

## 🏗️ Estrutura do Projeto

* `/backend-cardapio-digital` : API REST desenvolvida com Spring Boot 3 e Java 21.

* `/FRONTEND-CARDAPIO-DIGITAL` : Interface web responsiva desenvolvida com React e Vite.

* `docker-compose.yml` : Orquestrador dos containers de Banco de Dados, Backend e Frontend.

---

## 🚀 Como Executar

### 📋 Pré-requisitos

* Docker Desktop instalado e rodando.
* Portas `80`, `8080` e `5432` disponíveis na sua máquina.

### 🛠️ Passo a Passo

1. **Clone o repositório :**

```bash
git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
cd seu-repositorio
```

2. Suba os containers : Na raiz do projeto, execute o comando abaixo. O Docker irá baixar as imagens e configurar tudo automaticamente.

```bash
docker-compose up -d --build
``` 
---

## 🗄️ Informações do Banco de Dados
Os containers compartilham uma rede interna. Se precisar conectar uma ferramenta externa (DBeaver, IntelliJ, etc), utilize:

| Parâmetro | Valor |
| :--- | :--- |
| **Host** | `localhost` |
| **Porta** | `5432` |
| **Database** | `food` |
| **Usuário** | `cardapio` |
| **Senha** | `cardapio` |

---

## 🛠️ Comandos Úteis
| Ação | Comando |
| :--- | :--- |
| **Ver Logs** (Spring Boot / Nginx) | `docker compose logs -f` |
| **Parar o Projeto** | `docker compose down` |
| **Reset Total** (Limpar Banco e Volumes) | `docker compose down -v` |
| **Atualizar Alterações** | `docker compose up -d --build` |

---

## ⚠️ Observações Importantes
CORS : O backend está configurado para permitir requisições vindas de http://localhost.

Hot Reload : Como o projeto está rodando via Docker em modo de produção (Nginx/JAR), alterações no código exigem que você execute docker compose up -d --build novamente para ver as mudanças.