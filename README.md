# Notificações

## 📜 Descrição

Este projeto permite o cadastro e a gestão de Cronoanálises, com o objetivo de analisar e medir os tempos e movimentos necessários para a execução de tarefas ou atividades específicas em fluxos de trabalho vinculados a uma Instrução de Trabalho. Além disso, possibilita a exportação de dashboards e relatórios analíticos com base nos tempos coletados, oferecendo suporte à tomada de decisão e à melhoria contínua dos processos.

Este projeto é desenvolvido em **React**, utilizando as seguintes tecnologias:

- **React** para criação de interfaces de usuário.
- **NodeJS** para gestão de dependências.
- **Typescript** para tipagem de dados.
- **Docker** para containerização e deploy simplificado.

---

## 🚀 Tecnologias Utilizadas

- React
- NodeJS
- Typescript
- Yarn
- Axios
- Docker
- Keycloak
- Material IU
- React Query
- Axios
- React Router Dom
- Zustand
- i18n
- Yup
- React Hook Form

---

## ⚙️ Pré-requisitos

- [GIT](https://git-scm.com/)

---

## 📦 Configuração de Ambiente

### ⬇️ Clonar Repositório

```bash
# ⬇️ Clonar Repositório
> git clone https://dev.azure.com/lds-ifce/Giga%20-%20Gest%C3%A3o%20de%20Equipamentos/_git/notification-frontend

# Após isso use o comando abaixo para entrar na pasta do projeto
> cd crono-analysis-frontend

# 🔑 Variáveis de Ambiente
# Faça um clone do arquivo '.env.example' e o renomeie para '.env' de acordo com seu sistema operacional.

# Windows - PowerShell
> Copy-Item ".env.example" ".env"

# Linux
> cp .env.example .env
```

## 📦 Executando com Docker

> ⚙️ Pré-requisitos: [Docker e Docker Compose](https://www.docker.com/)

> Certifique-se de que a api está rodando (via Docker ou localmente) e que as variáveis de ambiente estão corretamente configuradas.

```bash
# 🔄 Para construção do container pela primeira vez.
> docker compose build

# ▶️ Iniciar o container Docker
> docker-compose up -d

# ⏸️ Parar os Containers Docker
> docker-compose stop

# 🧹 Limpar Containers e Volumes
# Remove todos os containers, redes e volumes persistentes.
> docker-compose down -v
```

---

## 📦 Executando Apenas com Yarn (Sem Docker)

> ⚙️ Pré-requisitos: [NodeJS](https://nodejs.org/dist/v22.12.0/node-v22.12.0-x64.msi)

> Certifique-se de que a api está rodando (via Docker ou localmente) e que as variáveis de ambiente estão corretamente configuradas.

```bash
# Caso não tenha o YARN instalado, execute o comando abaixo:
> npm install -g yarn

# Instalação das dependências
> yarn install

# Executar projeto em modo de desenvolvimento
> yarn dev

# Executar projeto em modo de produção
> yarn build
> yarn preview
```

---

## 🔒 HTTPS local com mkcert

Este projeto usa `vite-plugin-mkcert` para habilitar HTTPS em desenvolvimento sem precisar distribuir certificados PEM.

### Passos

- Instalação já está no projeto (dev dependency). Caso necessário: `yarn add -D vite-plugin-mkcert`.
- Mapear o hostname no arquivo hosts do Windows (executar editor como Administrador):
  - Abrir `C:\Windows\System32\drivers\etc\hosts`
  - Adicionar a linha: `127.0.0.1 timeAndMotion-local.nexusmulti.com`
  - Ou via PowerShell (Admin):
    ```powershell
    Add-Content -Path "C:\\Windows\\System32\\drivers\\etc\\hosts" -Value "`n127.0.0.1 timeAndMotion-local.nexusmulti.com"
    ```
- Executar o projeto: `yarn dev`
- Na primeira execução, o mkcert pode solicitar permissão para instalar a CA local (confie para evitar avisos no navegador).
- Acessar: `https://timeAndMotion-local.nexusmulti.com:5173/`

### Hostname via .env (por desenvolvedor)
Cada desenvolvedor pode definir seu próprio hostname local via variável `VITE_DEV_HOST`.

1) Crie um `.env.local` a partir do template:
```bash
cp .env.local.example .env.local
```
2) Edite o arquivo e ajuste o host/porta que preferir:
```env
VITE_DEV_HOST=timeAndMotion-local.nexusmulti.com
VITE_NOT_PORT=5173
```
3) No Windows, adicione o hostname escolhido no arquivo hosts:
```
127.0.0.1 timeAndMotion-local.nexusmulti.com
```
(ou use o comando em PowerShell mencionado acima)
4) Rode o projeto:
```bash
yarn dev
```
Observações:
- O HTTPS do Vite é ativado apenas em desenvolvimento; builds/CI não utilizam certificados locais.
- Se preferir usar certificados PEM próprios, é possível configurar via `.env.local` (opcional). Exemplo de variáveis:
  - `VITE_CERTS_DIR=C:/certs-locais`
  - `VITE_CERT_BASENAME=timeAndMotion-local.nexusmulti.com+2`
  - Ou `VITE_HTTPS_KEY` e `VITE_HTTPS_CERT` apontando diretamente para os arquivos.

### Resumo rápido para usar em outros projetos
- Cada projeto pode ter seu PRÓPRIO hostname via `.env` (`VITE_DEV_HOST`).
- Para cada hostname novo, adicione uma linha no arquivo hosts do Windows, por exemplo:
  - `127.0.0.1 meu-projeto-local.nexusmulti.com`
  - `127.0.0.1 outro-projeto-local.nexusmulti.com`
- Em cada projeto, ajuste no `.env.local`:
  - `VITE_DEV_HOST=<seu-hostname>` e, se quiser, `VITE_NOT_PORT=<sua-porta>`
- O `vite-plugin-mkcert` gera/usa automaticamente o certificado para o hostname configurado em cada projeto; não é necessário compartilhar PEMs.
- URL de acesso no dev: `https://<seu-hostname>:<sua-porta>`

---

## 🌐 Links de Ambientes

| Ambiente - iRede          | URL                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------ |
| **Local**                 | [http://localhost:5173](http://localhost:5173)                                             |
| **Desenvolvimento (Dev)** | [https://core-develop.nexusmulti.com](https://core-develop.nexusmulti.com)                 |
| **QA (Staging)**          | [https://core-staging.nexusmulti.com](https://core-staging.nexusmulti.com)                 |
| **Homolog (Hml)**         | [https://core-master.nexusmulti.com](https://core-master.nexusmulti.com)                   |
| **Keycloak**              | [https://sso.qa.grupomulti.com.br/auth/admin](https://sso.qa.grupomulti.com.br/auth/admin) |

| Ambiente - Multi          | URL                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------ |
| **QA**                    | [https://core-web-qa.grupomulti.com.br](https://core-web-qa.grupomulti.com.br)             |

---

## 📝 Observações

> **Nota 1:** Certifique-se de ter o Node.js versão 22+ instalado antes de prosseguir.
> **Nota 2:** Certifique-se de ter instaldo as dependências antes de executar o build.
