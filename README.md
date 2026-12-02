# API Client - Computadores (Reestilizado)

Versão reestilizada do **API Client - Computadores** com novo esquema de cores: tons de verde (forest) para marrom (amber), com background em tom marrom claro.

## Funcionalidades

- **GET**: carrega e atualiza a lista de computadores.
- **POST**: cadastra um computador com marca e modelo.
- **PUT**: edita os dados de um computador existente.
- **DELETE**: exclui um computador após confirmação.

A interface usa botões, tabela e um modal de formulário com componentes shadcn/ui. O modal é compartilhado entre cadastro e edição.

## Esquema de Cores

- **Background**: Tom marrom claro (oklch(0.96 0.015 70))
- **Primária**: Forest Green (oklch(0.45 0.15 140))
- **Secundária**: Tons de âmbar/marrom quente
- **Cards**: Branco com sombras sutis em forest

## Endpoint da API

```text
https://6afe2fc83a0e70bc8d532dd2.mockapi.io/frontend/api/computador
```

## Tecnologias

- React 19
- Next.js 16
- Tailwind CSS 4
- shadcn/ui (base-nova)
- Lucide React
- TypeScript

## Como executar

```bash
npm install
npm run dev
```