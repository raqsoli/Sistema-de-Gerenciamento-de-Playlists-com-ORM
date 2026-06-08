# Sistema de Gerenciamento de Playlists com ORM Prisma + PostgreSQL

## Descrição

Este projeto implementa um sistema de gerenciamento de músicas utilizando Prisma ORM com PostgreSQL. O objetivo é aplicar conceitos de modelagem relacional na prática, incluindo entidades fortes, entidade fraca, relacionamentos 1:N e N:N, além de operações CRUD completas.

O sistema modela artistas, usuários, músicas e playlists, com foco na tradução de um esquema relacional para um ORM funcional.

## Estrutura do projeto

trabalho-prisma/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── index.ts
│   ├── index-crud.ts
│   ├── index-nn.ts
│   ├── prismaClient.ts
│   │
│   └── repositories/
│       ├── artistaRepository.ts
│       ├── musicaRepository.ts
│       └── playlistRepository.ts
│
├── package.json
├── tsconfig.json
└── .env


## Descrição dos arquivos

### `schema.prisma`
Define o modelo do banco de dados, incluindo tabelas, tipos de dados, chaves primárias, chaves estrangeiras e relacionamentos entre entidades.

### `prismaClient.ts`
Instancia o PrismaClient, responsável pela comunicação entre a aplicação e o banco de dados PostgreSQL.

### `repositories/`
Camada responsável pelas operações no banco de dados. Cada repository implementa:
- CREATE
- READ
- UPDATE
- DELETE
- operações de relacionamento (1:N e N:N)

### `index.ts / index-crud.ts / index-nn.ts`
Arquivos de execução e teste do sistema:
- `index.ts`: testes iniciais
- `index-crud.ts`: testes completos de CRUD (artista e música)
- `index-nn.ts`: testes de relacionamento N:N (playlist e músicas)

## Requisitos

- Node.js instalado
- PostgreSQL em execução
- Banco configurado no `.env`
- Dependências instaladas (`npm install`)

## Instalação

Instalar dependências:

```bash
npm install
````

Gerar Prisma Client:

```bash
npx prisma generate
```

Aplicar schema no banco:

```bash
npx prisma db push
```

---

## Execução

Rodar CRUD:

```bash
npx ts-node src/index-crud.ts
```

Rodar testes de playlists (N:N):

```bash
npx ts-node src/index-nn.ts
```

Rodar teste simples:

```bash
npx ts-node src/index.ts
```

## Observações

* O banco pode ser resetado com:

  ```bash
  npx prisma db push --force-reset
  ```

* Após mudanças no schema, execute:

  ```bash
  npx prisma generate
  ```

* Os testes podem ser executados separadamente conforme necessidade.