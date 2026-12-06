# 🌐 Portfólio — Elder M. Fouraux

> **Ciência · GNU/Linux · Código** — da Química Teórica na UFRJ aos Ensaios em Voo e à Ciência da Computação.
> Single Page Website em HTML5, CSS3 e JavaScript puro, com formulário de contato gravando em **PostgreSQL (Supabase)**.

[![Site no ar](https://img.shields.io/badge/🔗%20Site-eldermf.github.io%2Fportfolio-8caaee?style=flat-square)](https://eldermf.github.io/portfolio/)
[![GitHub Pages](https://img.shields.io/badge/Hospedagem-GitHub%20Pages-292c3c?style=flat-square&logo=github)](https://eldermf.github.io/portfolio/)
[![Supabase](https://img.shields.io/badge/Banco-Supabase%20%2F%20PostgreSQL-a6d189?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com)
[![Tema](https://img.shields.io/badge/Tema-Catppuccin%20Frapp%C3%A9%20%2B%20Latte-ca9ee6?style=flat-square)](https://catppuccin.com)
[![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-ef9f76?style=flat-square)](LICENSE)

![Prévia do portfólio](assets/og-image.png)

---

## 📋 Sobre o projeto

Portfólio pessoal de **Elder M. Fouraux** — Químico com Atribuições Tecnológicas (UFRJ, 1991–1995), Bacharelando em **Ciência da Computação** e **Matemática** (UNINTER), Sargento Especialista em Eletrônica (EEAR, 1999), Técnico em Instrumentação de Ensaios em Voo (IPEV/DCTA, **Valete #71**) e usuário de GNU/Linux desde 2003.

Nasceu como atividade prática da disciplina **Desenvolvimento Web** do curso de Ciência da Computação da UNINTER e, na versão 2.0, virou um portfólio profissional pronto para divulgar em redes sociais.

| Recurso | Link |
|---|---|
| 🌍 Site publicado | https://eldermf.github.io/portfolio/ |
| 📦 Repositório | https://github.com/eldermf/portfolio |

---

## ✨ Destaques da versão 2.0

- **Terminal interativo** no topo (estilo kitty + fish) com `fastfetch` e comandos: `help`, `whoami`, `skills`, `ufrj`, `projetos`, `contato`, `theme`, `clear`… com histórico (↑/↓) e autocompletar (Tab).
- **Dois temas oficiais Catppuccin**: **Frappé** (escuro, padrão) e **Latte** (claro), respeitando a preferência do sistema e salvos no navegador.
- **Produção Acadêmica (UFRJ + UNINTER)**: TCC, Iniciação Científica, VIII SBQT, monitorias e o artigo em preparação sobre Transformada de Fourier — com um **aglomerado iônico Li⁺(LiF)₁₃ em 3D** desenhado em `<canvas>` (arraste para girar).
- **Demo de Fourier ao vivo**: sinal COMM + NAV + interferência EMI com ruído ajustável, **DFT calculada em JavaScript puro** e filtro passa-faixa no domínio da frequência.
- **Trajetória** em formato de `git log --graph` (1991 → HEAD).
- **Habilidades** agrupadas por área e **projetos filtráveis** (Web & Dados, Linux & Shell, Python & Ciência).
- **Formulário de contato real**, gravando no Supabase via API REST, com validação, contador de caracteres, honeypot anti-bot e limite de envios no banco.
- **Pronto para redes sociais**: metatags Open Graph/Twitter com imagem de prévia 1200×630 (`assets/og-image.png`) e favicon SVG.
- Acessível e leve: link “pular para o conteúdo”, `aria-*`, respeito a `prefers-reduced-motion`, foto otimizada (WebP ~40 KB em vez do JPEG de 20 MB).

---

## 📁 Estrutura

```
portfolio/
├── index.html            # Página única (8 seções)
├── style.css             # Estilos — tokens Catppuccin Frappé/Latte, grid, animações
├── script.js             # Tema, terminal, canvas (cluster + DFT), filtros, formulário
├── assets/
│   ├── elder.webp        # Foto (WebP, otimizada)
│   ├── elder.jpg         # Foto (fallback JPEG)
│   ├── og-image.png      # Prévia para redes sociais (1200×630)
│   └── favicon.svg
├── supabase/
│   ├── schema.sql        # Tabela, RLS, grants, anti-spam e gatilho de notificação
│   └── functions/notificar-contato/index.ts  # E-mail + WhatsApp
├── .nojekyll
├── LICENSE
└── README.md
```

## 🗂️ Seções

| # | Seção | Conteúdo |
|---|---|---|
| — | **Início** | Apresentação, cargo digitado dinamicamente, terminal interativo e números |
| 01 | **Sobre Mim** | Trajetória pessoal, foto e tags |
| 02 | **Habilidades** | Linguagens, Linux, Web & Dados, Ciência, Química Computacional, Aviônica |
| 03 | **Trajetória** | Linha do tempo 1991 → 2026 no estilo `git log` |
| 04 | **Produção Acadêmica** | UFRJ (TCC, IC, SBQT, monitoria) e UNINTER (monitoria + artigo) |
| 05 | **Formação** | Diplomas e cursos |
| 06 | **Projetos** | Demo de FFT + cards filtráveis |
| 07 | **Contato** | Formulário integrado ao Supabase + informações |

---

## 🗄️ Banco de dados (Supabase)

O formulário grava na tabela `public.contatos` do projeto **portfolio-eldermf** (região `sa-east-1`, São Paulo).

| Coluna | Tipo | Observação |
|---|---|---|
| `id` | `uuid` | PK, `gen_random_uuid()` |
| `nome` | `text` | 2–120 caracteres |
| `email` | `text` | validado por regex, normalizado em minúsculas |
| `assunto` | `text` | `oportunidade` · `freelance` · `academico` · `linux` · `outro` |
| `mensagem` | `text` | 10–5000 caracteres |
| `idioma`, `pagina` | `text` | metadados do navegador |
| `lido`, `respondido` | `boolean` | para eu controlar no painel |
| `criado_em` | `timestamptz` | `now()` |

**Segurança**

- **Row Level Security** ligado; o papel `anon` tem apenas `INSERT` (por coluna). Ninguém consegue ler, alterar ou apagar mensagens pelo site.
- A chave usada no `script.js` é a **chave publicável** (`sb_publishable_…`), feita para ficar no front-end. A chave `service_role` **nunca** deve ir para o repositório.
- Gatilho `contatos_limite_envio` bloqueia mais de 3 mensagens do mesmo e-mail em 10 minutos.

**Notificações:** a cada nova mensagem, o gatilho `contatos_notificar` chama a Edge Function `notificar-contato`, que envia um e-mail (Gmail SMTP), um aviso no Telegram (Bot API) e, opcionalmente, no WhatsApp (CallMeBot). Os dados de acesso ficam nos *secrets* da função (`GMAIL_USER`, `GMAIL_APP_PASSWORD`, `NOTIFY_EMAILS`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `WHATSAPP_PHONE`, `CALLMEBOT_APIKEY`), nunca no repositório.

**Como ler as mensagens:** painel do Supabase → *Table Editor* → `contatos`, ou no *SQL Editor*:

```sql
select criado_em, nome, email, assunto, mensagem
  from public.contatos
 where not lido
 order by criado_em desc;
```

Para recriar o banco em outro projeto, rode `supabase/schema.sql` no SQL Editor e troque `SUPABASE_URL` e `SUPABASE_KEY` no topo do `script.js`.

---

## ⚙️ Tecnologias

- **HTML5** semântico (`header`, `main`, `section`, `article`, `aside`, `footer`) + Open Graph
- **CSS3 puro** — custom properties, `color-mix()`, grid, flexbox, `backdrop-filter`, media queries, animações
- **JavaScript vanilla** — Intersection Observer, Canvas 2D, Pointer Events, Fetch API, `localStorage`
- **Supabase** — PostgreSQL 17, PostgREST, RLS

> Nenhum framework de CSS (Bootstrap, Tailwind…) ou JS (React, jQuery…) foi usado, conforme a atividade.

## 🎨 Paletas

| Papel | Frappé (escuro) | Latte (claro) |
|---|---|---|
| Fundo | Base `#303446` | Base `#eff1f5` |
| Fundo secundário | Mantle `#292c3c` | Mantle `#e6e9ef` |
| Texto | Text `#c6d0f5` | Text `#4c4f69` |
| Acento | Blue `#8caaee` | Blue `#1e66f5` |
| Destaque | Maroon `#ea999c` | Maroon `#e64553` |
| Ciência | Teal `#81c8be` | Teal `#179299` |
| Marca pessoal | Salmão `#975f55` | Salmão `#b8695b` |

O terminal permanece sempre em Frappé — igual ao meu kitty.

---

## ✅ Requisitos da atividade atendidos

- [x] Single Page Website com navegação por âncoras e menu fixo
- [x] Seções Sobre Mim, Formação, Portfólio e Contato (e mais quatro)
- [x] Formulário com nome, e-mail e mensagem, validado em JavaScript
- [x] Envio real para banco de dados (Supabase) com mensagem de confirmação
- [x] Menu responsivo (hamburger) e layout mobile
- [x] Alternância de tema claro/escuro
- [x] Código comentado · HTML5 · sem frameworks
- [x] Publicado no GitHub Pages

## 🚀 Rodando localmente

```bash
git clone https://github.com/eldermf/portfolio.git
cd portfolio
python -m http.server 8000      # depois abra http://localhost:8000
```

## 📜 Licença

MIT — veja [`LICENSE`](LICENSE).

<p align="center">
  Feito com ♥ no <strong>Arch Linux / CachyOS</strong> · fish 4.9.3 · Catppuccin Frappé · Elder M. Fouraux · 2026
</p>
