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
