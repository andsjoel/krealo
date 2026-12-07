# Publicação na Vercel

1. Crie o repositório no GitHub e envie os arquivos, incluindo o lockfile e `vercel.json`. Use o GitHub Actions para validar cada atualização.
2. Importe o repositório na Vercel, selecione Vite e configure Node.js 24. A instalação usa `npm ci`, o build usa `npm run build` e a saída é `dist`. Confirme a prévia antes de publicar.
3. Em Domains, adicione `krealo.com.br`. Se usar `www.krealo.com.br`, associe-o e configure seu redirecionamento para o domínio principal.
4. No provedor DNS atual, adicione os registros mostrados pelo painel da Vercel no momento da associação. O domínio pode permanecer sob o registrador atual.
5. Após a propagação, valide certificado e HTTPS, URL canônica, favicon, robots, sitemap, redirecionamento de www e acesso direto a uma rota desconhecida.
6. Para um produto independente, associe seu subdomínio ao projeto de hospedagem desse produto e configure os registros fornecidos pela hospedagem correspondente.

A integração GitHub–Vercel pode criar prévias e atualizar produção a partir da branch configurada. O roteamento aplica cabeçalhos básicos, serve os arquivos existentes primeiro e usa a SPA como fallback de caminhos de página. A rota desconhecida renderiza no cliente e pode manter HTTP 200. A home possui metadados no HTML gerado. Rotas futuras que exigirem metadados disponíveis para robôs sem JavaScript ou status HTTP próprios podem ser pré-renderizadas ou geradas estaticamente.

[Configuração da Vercel](https://vercel.com/docs/project-configuration/vercel-json) · [Domínios personalizados](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
