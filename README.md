# Servidor Fastify

Servidor simples construído com o framework **Fastify** em **TypeScript**, criado para estudar a criação de APIs HTTP com Node.js de forma rápida e tipada.

## Tecnologias

- Node.js
- TypeScript
- Fastify
- @fastify/cors

## Estrutura do projeto

- `src/servidor-fastify.ts` — código-fonte do servidor
- `dist/` — código compilado (JavaScript)
- `tsconfig.json` — configuração do TypeScript

## Como rodar

Pré-requisito: Node.js instalado.

```bash
# Clone o repositório
git clone https://github.com/FelipeMachado26/Servidor-Fastify.git
cd Servidor-Fastify

# Instale as dependências
npm install

# Compile o TypeScript
npm run build

# Inicie o servidor
npm run dev
```

> O script `dev` executa o servidor já compilado (`node dist/servidor-fastify.js`), por isso é necessário rodar `npm run build` antes da primeira execução — e sempre que alterar o código em `src/`.

## Autor

Felipe Machado — [github.com/FelipeMachado26](https://github.com/FelipeMachado26)
