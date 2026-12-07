# Design System

Os tokens em `src/styles/global.css` integram CSS Custom Properties ao Tailwind 4. Use background e foreground para a página, surface e surface-elevated para camadas, primary e primary-foreground para ações prioritárias, secondary e accent para destaques, muted e muted-foreground para informação secundária, border e ring para limites e foco, e success, warning e error para feedback. Sempre combine estados semânticos com texto.

A landing abre em tema escuro. O ponto central alterna entre claro e escuro com uma transição radial que respeita a preferência por movimento reduzido. No layout institucional das demais rotas, o tema segue o sistema por padrão. O controle alterna entre sistema, claro e escuro e grava a escolha localmente. A inicialização aplica a preferência antes da montagem do React.

Use Space Grotesk para títulos e Inter para texto e controles. A escala tem display, hero, page, section, heading, body, small, caption e label. Use incrementos de 4 px, o `Container` para limites horizontais e Lucide com tamanhos de 16, 20, 24 ou 32 px conforme a função. O botão de tema usa ícone de 16 px e alvo de pelo menos 44 px.

Button e Badge seguem a organização shadcn/ui em `src/components/ui`. Adicione primitives conforme o uso real. Use movimento finito e respeite `prefers-reduced-motion`.
