# Caderno Verde – Projeto Crisoverde

Conteúdo educativo interativo sobre sustentabilidade (poluição, práticas sustentáveis, energia, pilares e clima), com mini-desafios de fixação. Pensado como material de apoio antes do QuizzVerde.

## Estrutura do projeto

```
caderno-verde/
├── index.html      # Página única com as 5 seções (abas)
├── css/
│   └── style.css   # Todo o estilo, extraído do <style> original
├── js/
│   └── script.js   # Lógica das abas, acordeões e mini-desafios
├── vercel.json      # Headers de segurança para deploy na Vercel
├── _headers          # Headers de segurança para deploy na Netlify
└── README.md
```

Não há backend, build step ou dependências — é um site 100% estático.

## O que foi corrigido/melhorado em relação ao arquivo original

1. **Separação em pastas** — HTML, CSS e JS em arquivos próprios (mais fácil de dar manutenção e de versionar no Git).
2. **Remoção de todos os `onclick` inline** — os 32 botões de mini-desafio, os 5 links do menu de abas e os botões de acordeão usavam `onclick="..."` no HTML. Isso força o navegador a permitir `unsafe-inline` no CSP, o que é uma brecha de segurança. Tudo foi convertido para atributos `data-*` + `addEventListener` no `script.js`.
3. **CSP restrita** (`vercel.json` e `_headers`) — só permite scripts/estilos do próprio domínio + fontes do Google Fonts. Bloqueia iframes de terceiros (`frame-ancestors 'none'`), sniffing de MIME (`X-Content-Type-Options`) e clickjacking (`X-Frame-Options: DENY`).
4. **Acessibilidade** — abas agora usam `role="tab"`/`role="tabpanel"`/`aria-selected`, acordeões usam `aria-expanded`, e foi adicionado destaque de foco (`:focus-visible`) para navegação por teclado.
5. **Proteção contra duplo clique** — cada grupo de mini-desafio agora trava (`data-answered`) assim que respondido, evitando re-processamento acidental do resultado.
6. **Meta tags** — `description`, Open Graph e `theme-color` adicionados para melhor compartilhamento e SEO básico.
7. **Cache headers** — CSS e JS ficam com cache longo (`immutable`), já que os nomes de arquivo não mudam entre deploys pequenos (ajuste se for versionar os arquivos).

O conteúdo do quiz em si (perguntas, alternativas, feedback) **não foi alterado** — só a estrutura de código em volta.

## Deploy na Vercel (fluxo que você já usa)

```bash
cd caderno-verde
git init
git add .
git commit -m "Caderno Verde pronto para deploy"
git branch -M main
git remote add origin https://github.com/MarioDev77/caderno-verde.git
git push -u origin main
```

Depois é só importar o repositório na Vercel — **Framework Preset: Other**, sem build command, "Output Directory" = raiz (`.`). O `vercel.json` já cuida dos headers de segurança automaticamente.

## Deploy na Netlify (alternativa)

Arraste a pasta `caderno-verde` direto no painel da Netlify, ou conecte o repositório Git — o arquivo `_headers` já é lido automaticamente, sem configuração extra.

## Deploy no GitHub Pages (alternativa)

Ative Pages nas configurações do repositório, apontando para a branch `main` e pasta raiz (`/`). Os headers de segurança do `_headers`/`vercel.json` não funcionam no GitHub Pages (ele não lê esses arquivos), mas o site funciona normalmente.
