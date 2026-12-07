# Instruções do projeto Krealo

Este repositório representa o site institucional da Krealo. Antes de implementar novas funcionalidades, consulte este arquivo e a documentação relacionada em `docs/`.

- Preserve a independência de repositório, arquitetura, identidade e deploy dos produtos. Não implemente funcionalidades internas dos produtos neste projeto nem transforme o site em monorepo de aplicações. Integre produtos por links HTTPS confirmados.
- Siga a arquitetura feature-based e o layout institucional. Centralize configuração e conteúdo nos módulos existentes. Features podem importar componentes compartilhados. Componentes compartilhados devem permanecer independentes de features. Use `@/` entre módulos e caminhos relativos em uma mesma feature.
- Inspecione os componentes existentes e preserve funcionalidades antes de alterar ou consolidar código. Use TypeScript strict, exports nomeados, identificadores em inglês e conteúdo público em português brasileiro.
- Use obrigatoriamente o Design System da Krealo, seus tokens e primitives. Preserve foco visível, semântica, operação por teclado, contraste e movimento reduzido. Use WCAG 2.2 AA como referência.
- Priorize fontes locais, CSS e SVG leves, e verifique o impacto de novas dependências. Dependências sem necessidade imediata são proibidas.
- Valide as alterações com lint, formatação, typecheck, testes e build. Para mudanças visuais, revise desktop e mobile. Teste comportamentos do usuário e as regras do catálogo.
- Atualize a documentação afetada quando decisões arquiteturais mudarem e registre decisões relevantes em `docs/adr/`.
