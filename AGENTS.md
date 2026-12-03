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

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: roda o build de produção
- `npm run lint`: roda o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos

## Lint e formatação

- **ESLint** (flat config em `eslint.config.mjs`): usa `eslint-config-next/core-web-vitals`, conforme a documentação oficial do Next.js.
- **Prettier** (`.prettierrc.json`, opções padrão): o `.prettierignore` ignora build, dependências, lockfiles, `.agents` e `.claude`.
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

- **GitHub Actions** (`.github/workflows/lint.yml`) roda em todo pull request: `npm ci`, depois `npm run lint -- --max-warnings=0` e `npm run format:check`.
