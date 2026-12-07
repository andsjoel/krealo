# Convenções de desenvolvimento

Use identificadores técnicos em inglês e interface em português brasileiro. Componentes e tipos usam PascalCase, funções e variáveis usam camelCase, hooks começam com `use` e arquivos utilitários usam kebab-case. Prefira exports nomeados e `@/` para imports entre módulos. Imports relativos são adequados dentro de uma mesma feature.

Preserve TypeScript strict, use tipos explícitos nos limites e mantenha JSX simples. Reaproveite os componentes e tokens existentes. Valide experiências com consultas por papel e nome acessível e interações reais via Testing Library. Verifique rotas, foco, contraste, movimento reduzido, mobile e desktop. A meta de acessibilidade é WCAG 2.2 AA. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

Rode lint, formatação, typecheck, testes e build antes de concluir. Atualize a documentação e registre decisões arquiteturais quando o desenho do sistema mudar.
