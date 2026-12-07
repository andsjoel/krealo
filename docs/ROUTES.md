# Rotas

| Caminho | Estado                                         |
| ------- | ---------------------------------------------- |
| `/`     | Landing page institucional                     |
| `*`     | Página de rota desconhecida com retorno à home |

`/produtos`, `/kune`, `/parads`, `/sobre` e `/contato` são caminhos planejados. Ao publicar uma página, registre a rota explícita sob `RootLayout`, adicione metadados e inclua a URL no sitemap conforme sua disponibilidade. A página de rota desconhecida usa `noindex` no cliente. Links de aplicativos apontam para suas hospedagens por HTTPS.
