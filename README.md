# Krealo

Site institucional da Krealo, estúdio independente de produtos e experiências digitais. A primeira versão apresenta o estúdio e prepara o catálogo para quando houver produtos publicados.

## Desenvolvimento

Use Node.js 24 e npm. No PowerShell, use `npm.cmd` se a política de execução bloquear `npm.ps1`.

```sh
npm ci
npm run dev
```

| Comando                | Finalidade                                |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento               |
| `npm run build`        | Verificação TypeScript e build em `dist/` |
| `npm run preview`      | Prévia do build local                     |
| `npm run lint`         | ESLint                                    |
| `npm run lint:fix`     | Correções automáticas do ESLint           |
| `npm run format`       | Formatação com Prettier                   |
| `npm run format:check` | Checagem de formatação                    |
| `npm run typecheck`    | TypeScript strict                         |
| `npm test`             | Testes unitários e de interface           |
| `npm run test:watch`   | Testes em modo contínuo                   |

## Organização

React, Vite, TypeScript, React Router e Tailwind sustentam uma SPA estática. Os componentes de interface seguem a organização do shadcn/ui. O código institucional fica em `src/features`, o layout em `src/layouts`, as rotas em `src/app`, e as configurações da marca em `src/config`. Consulte [Stack](docs/TECH_STACK.md) e [Arquitetura](docs/ARCHITECTURE.md).

A home e a página de rota desconhecida estão implementadas. O Kune faz parte do catálogo interno com publicação desativada. O próximo marco é validar a prévia e publicar em `krealo.com.br`. Consulte [Deploy](docs/DEPLOYMENT.md) e [Roadmap](docs/ROADMAP.md).
