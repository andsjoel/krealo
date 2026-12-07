# ADR 0001 · Arquitetura institucional

**Status** — Aceita.

O primeiro lançamento tem conteúdo institucional estático e precisa evoluir com páginas dedicadas a produtos implantados separadamente. A decisão é usar uma SPA Vite e React, modular por feature, com React Router e catálogo tipado em código. Cada aplicação mantém sua própria arquitetura e se conecta ao site por links convencionais.

A solução permite publicação estática com layout compartilhado e dependências de execução limitadas. O fallback resolve rotas no cliente. Podem surgir necessidades de prévias sociais por produto, indexação sem JavaScript e status HTTP por rota. Nesses casos, reavalie a geração estática ou pré-renderização das páginas públicas.
