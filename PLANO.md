# Plano do projeto: cacabug-pc (1)-limpo

_Gerado pelo Mini SK em 31/12/2026, 17:40:00_

## Resumo

- Arquivos: **211** (9.7 MB)
- Tipo: projeto Node com 1 package.json
- Arquivos por tipo: JavaScript 144, PNG 32, Python 6, Markdown 6, HTML 5, JSON 4, SVG 4, ICO 2, Texto 2, YAML 1, Git 1, CSS 1, Batch 1, Shell 1, NSH 1
- Dependências diferentes: **5** (3 obrigatórias, 2 só para montar)
- Restos da Replit: **14 arquivo(s)**

## 📦 caca-bug-pc — `package.json`

- Arquivo principal: `electron/main.cjs`

**Comandos (scripts):**

| Comando | O que faz | Executa |
|---|---|---|
| `programa` | — | `electron .` |
| `exe` | — | `electron-builder --win nsis portable --x64 --publish never` |

**Dependências (o app precisa) — 3:**

| Pacote | Versão | Pra que serve | Tipo |
|---|---|---|---|
| `ws` | ^8.18.0 | Conexão em tempo real (WebSocket) | 🗄 Servidor |
| `msedge-tts` | >=1.3.4 | (sem descrição — toque no nome para ver no npm) | ❔ |
| `pg` | ^8.13.1 | Conexão com Postgres | 🛢 Banco |

**Dependências de montagem (dev) — 2:**

| Pacote | Versão | Pra que serve | Tipo |
|---|---|---|---|
| `electron` | 33.2.1 | Executável de computador (janela própria) | 💻 EXE |
| `electron-builder` | 25.1.8 | Gera o .exe do Electron | 💻 EXE |

## ⛔ Restos da Replit (tirar ou trocar)

- app/ferramentas/analisador-universal.js — 12 menção(ões)
- app/ferramentas/catalogador.js — 1 menção(ões)
- app/ferramentas/cirurgiao.js — 10 menção(ões)
- app/ferramentas/comparador-versoes.js — 1 menção(ões)
- app/ferramentas/oficina-v4.js — 1 menção(ões)
- app/ferramentas/porteiro.js — 4 menção(ões)
- app/ferramentas/preparador.js — 8 menção(ões)
- app/ferramentas/projeto-lab.js — 4 menção(ões)
- app/ferramentas/raiox-pacotes.js — 1 menção(ões)
- app/ferramentas/raiox-projetos.js — 15 menção(ões)
- app/js/60-comparar.js — 3 menção(ões)
- app/js/lib/plano-core.js — 2 menção(ões)
- PLANO.md — 5 menção(ões)
- RECEITA.md — 2 menção(ões)

## Arquivos importantes (6) — mandar estes para a IA

- `.github/workflows/programa-exe.yml`
- `app/manifest.json`
- `electron/main.cjs`
- `electron/preload.cjs`
- `manifest.json`
- `package.json`

## Estrutura completa (211 arquivos)

```
├── .github/
│   └── workflows/
│       └── programa-exe.yml
├── .sk/
│   └── hub.json
├── app/
│   ├── css/
│   │   └── app.css
│   ├── ferramentas/
│   │   ├── ai-studio/
│   │   │   ├── icons/
│   │   │   │   ├── icon-192.png
│   │   │   │   └── icon-512.png
│   │   │   ├── js/
│   │   │   │   ├── ais-tudo.js
│   │   │   │   ├── baixar-seguro.js
│   │   │   │   ├── celular-firme.js
│   │   │   │   ├── conversa-celular.js
│   │   │   │   ├── economico.js
│   │   │   │   ├── editor-projeto.js
│   │   │   │   ├── ferramentas-extras.js
│   │   │   │   ├── github-projeto.js
│   │   │   │   ├── isolado.js
│   │   │   │   ├── juridico-motor.js
│   │   │   │   ├── kits-terminal.js
│   │   │   │   ├── md-vivo.js
│   │   │   │   ├── modo-juridico.js
│   │   │   │   ├── montar-app.js
│   │   │   │   ├── pacotes.js
│   │   │   │   ├── partes-juntar.js
│   │   │   │   ├── pc-acoes.js
│   │   │   │   ├── pc-extras.js
│   │   │   │   ├── ponte-pai.js
│   │   │   │   ├── previa-viva.js
│   │   │   │   ├── receitas-guardar.js
│   │   │   │   ├── receitas-leitor.js
│   │   │   │   ├── receitas-prontas.js
│   │   │   │   ├── receitas.js
│   │   │   │   ├── repo-ais.js
│   │   │   │   ├── rodar-projeto.js
│   │   │   │   ├── saldo-comum.js
│   │   │   │   ├── sk-repo.js
│   │   │   │   ├── tela-compacta.js
│   │   │   │   ├── terminal-chat.js
│   │   │   │   ├── terminal-claro.js
│   │   │   │   ├── voz-ais.js
│   │   │   │   ├── voz-conversa.js
│   │   │   │   └── zip-indice.js
│   │   │   ├── kits/
│   │   │   │   ├── juntar.py
│   │   │   │   ├── organizar.py
│   │   │   │   ├── servir.py
│   │   │   │   ├── verificar.bat
│   │   │   │   ├── verificar.sh
│   │   │   │   └── voz-francisco.py
│   │   │   ├── lib/
│   │   │   │   ├── jszip.min.js
│   │   │   │   └── segredos.js
│   │   │   └── index.html
│   │   ├── kits/
│   │   │   └── voz-francisco.py
│   │   ├── lib/
│   │   │   └── jszip.min.js
│   │   ├── um-por-um/
│   │   │   └── index.html
│   │   ├── analisador-corretor.js
│   │   ├── analisador-projeto.js
│   │   ├── analisador-universal.js
│   │   ├── backup-pc.js
│   │   ├── banco-neon.js
│   │   ├── caca-sql.js
│   │   ├── catalogador.js
│   │   ├── cesta-ideias.js
│   │   ├── chaves.js
│   │   ├── cirurgiao-juridico.js
│   │   ├── cirurgiao.js
│   │   ├── colador-links.js
│   │   ├── colecionador-comandos.js
│   │   ├── colecionador-receitas.js
│   │   ├── comparador-versoes.js
│   │   ├── conversor-imagem.js
│   │   ├── corretor-auto.js
│   │   ├── dashboard-projeto.js
│   │   ├── debug-visual.js
│   │   ├── dependencias.js
│   │   ├── desembrulhar.js
│   │   ├── destravar-html.js
│   │   ├── dissecador.js
│   │   ├── dividir-juntar.js
│   │   ├── extrator-regras.js
│   │   ├── faxina-sk.js
│   │   ├── gerador-eas.js
│   │   ├── gerador-relatorio.js
│   │   ├── gerar-apk-eas.js
│   │   ├── iara-mapeador.js
│   │   ├── imagem.js
│   │   ├── juntador-plus.js
│   │   ├── juntar-mds.js
│   │   ├── laboratorio-html.js
│   │   ├── leitor-backup.js
│   │   ├── leitor-md.js
│   │   ├── leitor.js
│   │   ├── limpa-projeto.js
│   │   ├── mapa-rotas.js
│   │   ├── mapeador.js
│   │   ├── markdown.js
│   │   ├── medidor-imagem.js
│   │   ├── meu-caminho.js
│   │   ├── monta-projeto.js
│   │   ├── montador-universal.js
│   │   ├── montador.js
│   │   ├── montar.py
│   │   ├── oficina-v4.js
│   │   ├── ordem.txt
│   │   ├── playground.js
│   │   ├── porteiro.js
│   │   ├── preparador.js
│   │   ├── preparar-prints.js
│   │   ├── procurar.js
│   │   ├── projeto-lab.js
│   │   ├── pwa-builder.js
│   │   ├── pwa.js
│   │   ├── raio-x-pasta.js
│   │   ├── raiox-pacotes.js
│   │   ├── raiox-projetos.js
│   │   ├── raiox-zip.js
│   │   ├── raiox.js
│   │   ├── recorta-monta.js
│   │   ├── restaurador.js
│   │   ├── scanner-pro.js
│   │   ├── sem-chiclete.js
│   │   ├── sk-mapa.js
│   │   ├── testar-ia.js
│   │   ├── triagem.js
│   │   ├── tsx-para-html.js
│   │   ├── um-por-um.js
│   │   ├── validador-api.js
│   │   └── virar-app.js
│   ├── icons/
│   │   ├── apple-touch-icon.png
│   │   ├── icon-128.png
│   │   ├── icon-144.png
│   │   ├── icon-152.png
│   │   ├── icon-16.png
│   │   ├── icon-180.png
│   │   ├── icon-192.png
│   │   ├── icon-32.png
│   │   ├── icon-384.png
│   │   ├── icon-48.png
│   │   ├── icon-512.png
│   │   ├── icon-72.png
│   │   ├── icon-96.png
│   │   ├── icon.svg
│   │   ├── maskable-192.png
│   │   ├── maskable-512.png
│   │   └── maskable.svg
│   ├── js/
│   │   ├── lib/
│   │   │   ├── chat-oficial.js
│   │   │   ├── expo-core.js
│   │   │   ├── kits-embutidos.js
│   │   │   ├── organizar-core.js
│   │   │   ├── plano-core.js
│   │   │   └── sk-repo.js
│   │   ├── 00-core.js
│   │   ├── 20-zip.js
│   │   ├── 30-projeto.js
│   │   ├── 40-ferramentas.js
│   │   ├── 45-organizar.js
│   │   ├── 46-limpo.js
│   │   ├── 47-abrir-github.js
│   │   ├── 48-repo.js
│   │   ├── 50-relatorios.js
│   │   ├── 60-comparar.js
│   │   ├── 70-ia.js
│   │   ├── 80-terminal.js
│   │   ├── 99-app.js
│   │   ├── janela-pc.js
│   │   └── tema.js
│   ├── lib/
│   │   ├── acorn.min.js
│   │   ├── diff-LICENSE.txt
│   │   ├── diff.min.js
│   │   ├── jszip-LICENSE.md
│   │   ├── jszip.min.js
│   │   └── pako.min.js
│   ├── favicon.ico
│   ├── index.html
│   ├── LEIA-ME.md
│   ├── manifest.json
│   ├── README.md
│   ├── service-worker.js
│   └── sw.js
├── electron/
│   ├── faxina.cjs
│   ├── instalar.nsh
│   ├── main.cjs
│   ├── navegador.html
│   ├── ponte.cjs
│   ├── preload-nav.cjs
│   ├── preload.cjs
│   ├── saude.cjs
│   ├── terminal.cjs
│   └── voz.cjs
├── icons/
│   ├── apple-touch-icon.png
│   ├── icon-128.png
│   ├── icon-144.png
│   ├── icon-152.png
│   ├── icon-16.png
│   ├── icon-180.png
│   ├── icon-192.png
│   ├── icon-32.png
│   ├── icon-384.png
│   ├── icon-48.png
│   ├── icon-512.png
│   ├── icon-72.png
│   ├── icon-96.png
│   ├── icon.svg
│   ├── maskable-192.png
│   ├── maskable-512.png
│   └── maskable.svg
├── .gitignore
├── favicon.ico
├── index.html
├── LEIA-ME.md
├── manifest.json
├── package.json
├── PLANO.md
├── RECEITA.md
└── service-worker.js
```
