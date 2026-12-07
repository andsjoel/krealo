# Arquitetura

A SPA estática usa composição feature-based. `src/app/App.tsx` declara rotas, `src/layouts` concentra os elementos institucionais e `src/features` reúne os módulos de home, catálogo e página não encontrada. `src/components` reúne a interface compartilhada. `src/config/site.ts` centraliza os dados do site, que o Vite também usa para gerar os metadados estáticos e arquivos de descoberta.

Features podem usar componentes compartilhados. Componentes compartilhados dependem de utilitários, tokens e configuração global. O layout é composto pelas rotas. Conteúdo localizado vive em módulos da feature ou na configuração global conforme o seu uso.

Cada produto pode receber uma rota institucional explícita sob o layout comum. Serviços, armazenamento e integrações entram quando uma necessidade concreta justificar sua adoção. A decisão inicial está registrada na [ADR 0001](adr/0001-institutional-architecture.md).
