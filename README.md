# Fallen Lineage Index & Build Builder

Aplicação estática modularizada (HTML, CSS e JavaScript puro) contendo todo o compêndio do jogo **Fallen Lineage** (Patch 30 Nov 2026) e um simulador completo de builds.

## Estrutura dos Arquivos
- `index.html`: Estrutura semântica e abas da interface.
- `styles.css`: Tema escuro responsivo e componentes visuais.
- `data.js`: Base de dados completa (54 Ultras, 18 Supers, 6 Classes Base, 84 Itens Epic+, 10 Raças, 50 Linhagens, 4 Origens, 20 Gemas, Árvore de Passivas, Reações e Status).
- `i18n.js`: Suporte de internacionalização (Português, Inglês e Espanhol).
- `app.js`: Motor reativo do Build Builder, calculadora de atributos/caps, validação de engaste de gemas e simulador de Reroll com Pity.

## Como Hospedar Gratuitamente (Sem Backend)
1. **GitHub Pages (Grátis, ilimitado para sites estáticos):**
   - Crie um repositório público no GitHub (ex.: `fallen-lineage-index`).
   - Envie os 5 arquivos (`index.html`, `styles.css`, `data.js`, `i18n.js`, `app.js`) para a raiz do repositório.
   - Vá em **Settings → Pages**, selecione a branch `main` e pasta `/ (root)` e clique em **Save**.
   - Seu link ficará online em `https://seu-usuario.github.io/fallen-lineage-index/`.
2. **Cloudflare Pages / Netlify Drop / Vercel:**
   - Basta arrastar a pasta descompactada diretamente no painel do **Netlify Drop** (`app.netlify.com/drop`) ou **Cloudflare Pages** para gerar um link HTTPS instantâneo em segundos.
