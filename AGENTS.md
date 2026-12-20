# AGENTS.md

## Visão geral

**Gênio Quiz** é um quiz de perguntas e respostas feito com **Next.js 16** e **React 19**. Faz parte do repositório do curso de dev com IA (`projeto-curso-dev-ia`).

## Conteúdo

- As perguntas alternam entre **futebol** e **pagode**.
- Algumas perguntas são "pegadinhas" (`trick: true`).
- Formato de cada pergunta em `QUESTIONS`: `{c: categoria, q: enunciado, o: [opções], a: índice da correta, trick?: true}`.

## Estrutura

- `app/page.js`: toda a lógica e as perguntas (componente cliente, `"use client"`).
- `app/layout.js`: layout raiz.
- `app/globals.css`: estilos globais.
- `app/api/v1/status/route.js`: rota `GET /api/v1/status`, que retorna `updated_at` (data e hora atual em ISO 8601) e, em `dependencies.database`, a `version` do Postgres, o `max_connections` e as `opened_connections` no banco do projeto.
- `lib/database.js`: função `query(text, values)`, que abre uma conexão com o Postgres (driver `pg`, conexão pela `DATABASE_URL`; usa SSL só em homologação e produção, ou seja, com `VERCEL_ENV` igual a `preview` ou `production`, validando com a CA em `POSTGRES_CA` se ela existir; o banco local não usa SSL), roda a query e fecha a conexão.

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: roda o build de produção
- `npm run lint`: roda o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm run services:up`: sobe o Postgres local no Docker e espera ficar saudável
- `npm run services:stop`: para o container do Postgres
- `npm run services:down`: remove o container (o volume com os dados é mantido)
- `npm test`: faz o build de produção (`next build`) e roda os testes do Vitest

## Banco de dados

- **PostgreSQL 19.0** (`postgres:19.0-alpine`) via Docker Compose (`compose.yaml`), na porta 5432, com os dados no volume `postgres-data`.
- A aplicação conecta pela `DATABASE_URL`; as variáveis `POSTGRES_*` servem só para o container do Docker criar o usuário e o banco.
- Credenciais de desenvolvimento em `.env.development` (ignorado pelo git); o modelo versionado é o `.env.example`. Para configurar, copie o `.env.example` para `.env.development`.

## Testes

- **Vitest** (`vitest.config.mjs`): os testes ficam em `tests/**/*.test.js`.
- **Regra:** toda rota (página ou API) precisa de um teste E2E em `tests/` que faça a requisição HTTP ao servidor de verdade (`inject("baseUrl")`) e, se a rota usa o banco, que use o Postgres de verdade. Nada de mocks de servidor ou de banco. Ao criar ou alterar uma rota, crie ou atualize o teste dela no mesmo commit.
- Os testes precisam do Postgres rodando (`npm run services:up`).
- O `globalSetup` (`tests/setup/server.js`) carrega o `.env.development` (o `next start` não lê esse arquivo) e sobe o build de produção com `next start` na porta 3100 (ou `TEST_PORT`) e, ao fim dos testes, o desliga (SIGTERM, com SIGKILL após 5 s se não sair) e espera o processo terminar; os testes pegam a URL com `inject("baseUrl")`.
- `tests/home.test.js` verifica que a home retorna 200 e mostra "Em construção".
- `tests/not-found.test.js` verifica que um endereço inexistente retorna 404.
- `tests/routes-coverage.test.js` garante a regra acima: procura as rotas em `app/` (arquivos `page.*` e `route.*`, sem contar pastas `_privadas` e `@slots`, e tirando os `(grupos)` do caminho) e falha se nenhum teste fizer `fetch` em `${inject("baseUrl")}<rota>`. Segmentos dinâmicos (`[id]`) aceitam qualquer valor no teste.
- `tests/status.test.js` verifica que `/api/v1/status` retorna 200, um `updated_at` em ISO 8601 próximo da hora atual e os dados do banco (versão 19.0, 100 conexões no máximo e 1 aberta).

## Lint e formatação

- **ESLint** (flat config em `eslint.config.mjs`): usa `eslint-config-next/core-web-vitals`, conforme a documentação oficial do Next.js.
- **Prettier** (`.prettierrc.json`, opções padrão): o `.prettierignore` ignora build, dependências, lockfiles, `.agents` e `.claude`.
- **@vitest/eslint-plugin**: aplica as regras recomendadas do Vitest (`vitest.configs.recommended`) em `tests/**/*.js`. A regra `vitest/valid-expect` aceita até 2 argumentos, para permitir a mensagem de erro no `expect(valor, mensagem)`.
- `eslint-config-prettier` desativa no ESLint as regras de formatação que conflitam com o Prettier.
- Depois de alterar código, rode `npm run format` e `npm run lint`.

## Hook de pre-commit

- **Husky** (`.husky/pre-commit`) roda `npx lint-staged` antes de cada commit. O script `prepare` (`husky`) instala os hooks ao rodar `npm install`.
- **lint-staged** (chave `lint-staged` no `package.json`) roda só nos arquivos em stage:
  - `*.{js,jsx,mjs,cjs}`: `eslint --fix --max-warnings=0 --no-warn-ignored` e depois `prettier --write`, em sequência.
  - Demais arquivos: `prettier --ignore-unknown --write`.
- As globs não se sobrepõem, para evitar que ESLint e Prettier editem o mesmo arquivo ao mesmo tempo.
- Se o ESLint encontrar erro ou aviso, o commit é bloqueado.

## CI

- **GitHub Actions** (`.github/workflows/lint.yml`) roda em todo pull request dois jobs em paralelo, ambos depois de `npm ci`:
  - `lint`: `npm run lint -- --max-warnings=0` e `npm run format:check`.
  - `test`: copia o `.env.example` para `.env.development`, sobe o Postgres com `npm run services:up` e roda `npm test` (build de produção + Vitest).
