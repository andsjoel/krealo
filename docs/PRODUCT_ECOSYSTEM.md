# Ecossistema de produtos

Cada produto mantém repositório, arquitetura, identidade, infraestrutura e deploy independentes. O site institucional apresenta produtos em páginas como `krealo.com.br/kune`. O aplicativo pode usar `kune.krealo.com.br` após a confirmação de seu endereço. A comunicação ocorre por links HTTPS convencionais.

O catálogo está em `src/features/products/catalog.ts`. Use IDs estáveis e slugs exclusivos. Os estados são `planned`, `development`, `beta`, `available` e `archived`. Apenas itens publicados e não arquivados aparecem na listagem padrão. A seção surge quando houver um produto elegível. O acesso ao aplicativo exige status disponível e uma URL HTTPS confirmada. Kune está em desenvolvimento com publicação desativada. Parads é uma possibilidade futura.
