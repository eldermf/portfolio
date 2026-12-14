<div align="center">

# `[emf@jarwis]` · Portfólio de Elder M. Fouraux

**Ciência · GNU/Linux · Código**

*Da Química Teórica na UFRJ aos Ensaios em Voo — e agora à Ciência da Computação.*

[![Site no ar](https://img.shields.io/badge/🌍_site-eldermf.github.io%2Fportfolio-8caaee?style=for-the-badge&labelColor=303446)](https://eldermf.github.io/portfolio/)
[![Licença MIT](https://img.shields.io/badge/licença-MIT-ef9f76?style=for-the-badge&labelColor=303446)](LICENSE)

[![HTML5](https://img.shields.io/badge/HTML5-e78284?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-8caaee?style=flat-square&logo=css&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript_puro-e5c890?style=flat-square&logo=javascript&logoColor=303446)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL_17-85c1dc?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/docs/17/)
[![Supabase](https://img.shields.io/badge/Supabase-a6d189?style=flat-square&logo=supabase&logoColor=303446)](https://supabase.com/docs)
[![Deno](https://img.shields.io/badge/Edge_Functions-ca9ee6?style=flat-square&logo=deno&logoColor=white)](https://supabase.com/docs/guides/functions)
[![Telegram](https://img.shields.io/badge/Telegram_Bot-99d1db?style=flat-square&logo=telegram&logoColor=303446)](https://core.telegram.org/bots/api)
[![Catppuccin](https://img.shields.io/badge/Catppuccin-Frappé_%2B_Latte-f4b8e4?style=flat-square&labelColor=303446)](https://catppuccin.com/palette)

<br>

<a href="https://eldermf.github.io/portfolio/">
  <img src="assets/og-image.png" alt="Prévia do portfólio" width="820">
</a>

</div>

---

## 📑 Sumário

- [Sobre](#-sobre)
- [O que tem no site](#-o-que-tem-no-site)
- [Arquitetura](#️-arquitetura)
- [Formulário de contato e notificações](#️-formulário-de-contato-e-notificações)
- [Segurança](#-segurança)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Como rodar e publicar](#-como-rodar-e-publicar)
- [Como recriar o back-end do zero](#-como-recriar-o-back-end-do-zero)
- [Paleta de cores](#-paleta-de-cores)
- [Requisitos da atividade](#-requisitos-da-atividade-uninter)
- [Licença](#-licença)

---

## 👋 Sobre

Portfólio pessoal de **Elder M. Fouraux**:

- ⚗️ **Bacharel em Química** com Atribuições Tecnológicas — **UFRJ** (1991–1995), com Iniciação Científica em **Química Teórica**
- 🔧 **Sargento Especialista em Eletrônica** — EEAR (1999), mantenedor de aviônicos da FAB
- ✈️ **Técnico em Instrumentação de Ensaios em Voo** — IPEV/DCTA (2006) · **Valete #71**
- 💻 Bacharelando em **Ciência da Computação** e **Matemática** — UNINTER · monitor de Matemática (2026)
- 🐧 Usuário de **GNU/Linux desde 2003**: Arch / CachyOS, Hyprland, MangoWM, bspwm, fish

O projeto nasceu como atividade prática da disciplina **Desenvolvimento Web** (UNINTER). Na versão 2, virou um portfólio profissional, com **back-end real**, avisos automáticos de novas mensagens e pronto para ser divulgado nas redes sociais.

---

## ✨ O que tem no site

| | Seção | Destaques |
|---|---|---|
| 🖥️ | **Início** | Cargo “digitado” ao vivo, **terminal interativo** (kitty + fish) com `fastfetch` e números da carreira |
| 👤 | **Sobre Mim** | Trajetória, foto e tags |
| 🧰 | **Habilidades** | Seis áreas: Linguagens, Linux, Web & Dados, Ciência & Matemática, Química Computacional, Aviônica |
| 🌿 | **Trajetória** | Linha do tempo **1991 → HEAD** no estilo `git log --graph` |
| 🔬 | **Produção Acadêmica** | TCC, Iniciação Científica, VIII SBQT (1995), monitorias UFRJ/UNINTER e artigo sobre Fourier · **aglomerado iônico Li⁺(LiF)₁₃ em 3D** (arraste para girar) |
| 🎓 | **Formação** | Diplomas e cursos |
| 📡 | **Projetos** | **Demo de Fourier ao vivo** (DFT em JS puro + filtro passa-faixa) e cards filtráveis por categoria |
| ✉️ | **Contato** | Formulário real gravando em banco de dados, com aviso instantâneo por e-mail e Telegram |

### ⌨️ Comandos do terminal

Clique no terminal do topo e digite:

```text
help        lista de comandos           ufrj        pesquisa na UFRJ (1991–96)
whoami      quem sou eu                 projetos    rola até os projetos
skills      minha stack                 contato     rola até o formulário
fastfetch   info do sistema             theme       alterna Frappé ↔ Latte
clear       limpa a tela                ↑ / ↓ / Tab histórico e autocompletar
```

…e alguns *easter eggs* para quem conhece Linux (`sudo`, `pacman`, `vim`, `rm`).

### 🎯 Outros detalhes

- 🌗 **Dois temas oficiais Catppuccin** (Frappé escuro e Latte claro), que seguem a preferência do sistema e ficam salvos no navegador, sem “piscar” ao carregar
- 📱 **Responsivo**, com menu hamburger no celular
- ♿ **Acessível**: “pular para o conteúdo”, `aria-*` e respeito a `prefers-reduced-motion`
- 🔗 **Open Graph / Twitter Card**: o link mostra uma prévia bonita no LinkedIn, WhatsApp, Instagram e Telegram
- ⚡ **Leve**: foto em WebP (~40 KB), nenhum framework e nenhum build

---

## 🏗️ Arquitetura

```mermaid
flowchart LR
    V([👤 Visitante]) -->|preenche o formulário| S[🌍 Site estático<br/>GitHub Pages / Vercel]
    S -->|POST /rest/v1/contatos<br/>chave publicável| DB[(🗄️ PostgreSQL<br/>tabela contatos<br/>RLS: só INSERT)]
    DB -->|trigger AFTER INSERT<br/>pg_net| F[⚙️ Edge Function<br/>notificar-contato]
    F -->|SMTP 465| G[📧 Gmail<br/>2 caixas de entrada]
    F -->|Bot API| T[💬 Telegram]
    F -.->|opcional| W[📱 WhatsApp<br/>CallMeBot]
```

O site é **100% estático** (HTML + CSS + JS). O back-end inteiro roda no Supabase:

1. O navegador envia a mensagem direto para a **API REST** do banco.
2. O **Row Level Security** só permite *inserir*: ninguém consegue ler nem alterar nada pelo site.
3. Um **gatilho** no PostgreSQL chama a **Edge Function** (Deno/TypeScript), mandando apenas o `id` da mensagem.
4. A função busca a mensagem com credenciais de servidor, marca `notificado_em` (assim cada mensagem é avisada **uma única vez**) e dispara os avisos.

---

## ✉️ Formulário de contato e notificações

### Tabela `public.contatos`

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | `uuid` | chave primária, `gen_random_uuid()` |
| `nome` | `text` | 2 a 120 caracteres |
| `email` | `text` | validado por regex e normalizado em minúsculas |
| `assunto` | `text` | `oportunidade` · `freelance` · `academico` · `linux` · `outro` |
| `mensagem` | `text` | 10 a 5000 caracteres |
| `idioma`, `pagina` | `text` | metadados do navegador |
| `lido`, `respondido` | `boolean` | controle manual no painel |
| `notificado_em` | `timestamptz` | preenchido pela Edge Function |
| `criado_em` | `timestamptz` | `now()` |

### Canais de aviso

| Canal | Como funciona | Secrets necessários |
|---|---|---|
| 📧 **E-mail** | Gmail SMTP (porta 465) com **senha de app**; o *Responder* vai direto para o visitante | `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `NOTIFY_EMAILS` |
| 💬 **Telegram** | Bot próprio criado no @BotFather | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` |
| 📱 **WhatsApp** *(opcional)* | API gratuita do CallMeBot | `WHATSAPP_PHONE`, `CALLMEBOT_APIKEY` |

Cada canal é **independente**: se faltar algum secret, ele é simplesmente ignorado, sem derrubar os outros.

### Lendo as mensagens

No painel do Supabase → **Table Editor** → `contatos`, ou no **SQL Editor**:

```sql
-- mensagens ainda não lidas
select criado_em, nome, email, assunto, mensagem
  from public.contatos
 where not lido
 order by criado_em desc;

-- marcar como lida
update public.contatos set lido = true where id = '<uuid>';
```

---

## 🔒 Segurança

- 🛡️ **RLS ligado**: o papel `anon` tem `INSERT` em colunas específicas e nenhum `SELECT`, `UPDATE` ou `DELETE`.
- 🔑 A chave do `script.js` é a **chave publicável** (`sb_publishable_…`), feita para ficar no front-end. A *service role* e todas as senhas ficam apenas nos **secrets** da Edge Function, **nunca** no repositório.
- 🚦 **Anti-spam** no banco: no máximo 3 mensagens por e-mail a cada 10 minutos e 30 por hora no total.
- 🍯 **Honeypot**: um campo invisível descarta envios de robôs.
- 🧼 Todo texto do visitante é **escapado** antes de virar HTML (no site, no e-mail e no Telegram).

---

## 📁 Estrutura de pastas

```text
portfolio/
├── index.html                      # página única (8 seções) + metatags Open Graph
├── style.css                       # tokens Catppuccin Frappé/Latte, grid, animações
├── script.js                       # tema, terminal, canvas 3D, DFT, filtros, formulário
├── assets/
│   ├── elder.webp / elder.jpg      # foto otimizada (+ fallback)
│   ├── og-image.png                # prévia para redes sociais (1200×630)
│   └── favicon.svg
├── supabase/
│   ├── schema.sql                  # tabela, RLS, grants, anti-spam e gatilho
│   └── functions/
│       └── notificar-contato/
│           └── index.ts            # Edge Function: e-mail + Telegram + WhatsApp
├── .nojekyll
├── LICENSE
└── README.md
```

---

## 🚀 Como rodar e publicar

### Localmente

```fish
git clone https://github.com/eldermf/portfolio.git
cd portfolio
python -m http.server 8000     # abra http://localhost:8000
```

### Publicação

| Onde | Como |
|---|---|
| **GitHub Pages** | *Settings → Pages → Deploy from a branch → `master` / root*. Cada `git push` publica sozinho em `eldermf.github.io/portfolio`. |
| **Vercel** | *Add New → Project → Import* `eldermf/portfolio`, com *Framework Preset* **Other**, sem build. Cada `git push` gera um novo deploy automático. |

> Os dois podem rodar ao mesmo tempo: o formulário funciona em qualquer endereço, porque fala direto com o banco.

---

## 🧪 Como recriar o back-end do zero

1. Crie um projeto em [supabase.com](https://supabase.com) (região **São Paulo**, `sa-east-1`).
2. Rode **`supabase/schema.sql`** no *SQL Editor* e troque a URL da função no gatilho `contatos_notificar` pela do novo projeto.
3. Publique a função:
   ```fish
   supabase functions deploy notificar-contato --no-verify-jwt
   ```
4. Em *Edge Functions → Secrets*, cadastre os secrets dos canais que quiser usar (tabela acima).
5. No topo do `script.js`, troque `SUPABASE_URL` e `SUPABASE_KEY` pelos do novo projeto.

---

## 🎨 Paleta de cores

| Papel | 🌙 Frappé (escuro) | ☀️ Latte (claro) |
|---|---|---|
| Fundo | ![](https://placehold.co/12x12/303446/303446.png) `#303446` | ![](https://placehold.co/12x12/eff1f5/eff1f5.png) `#eff1f5` |
| Fundo secundário | ![](https://placehold.co/12x12/292c3c/292c3c.png) `#292c3c` | ![](https://placehold.co/12x12/e6e9ef/e6e9ef.png) `#e6e9ef` |
| Texto | ![](https://placehold.co/12x12/c6d0f5/c6d0f5.png) `#c6d0f5` | ![](https://placehold.co/12x12/4c4f69/4c4f69.png) `#4c4f69` |
| Acento (Blue) | ![](https://placehold.co/12x12/8caaee/8caaee.png) `#8caaee` | ![](https://placehold.co/12x12/1e66f5/1e66f5.png) `#1e66f5` |
| Destaque (Maroon) | ![](https://placehold.co/12x12/ea999c/ea999c.png) `#ea999c` | ![](https://placehold.co/12x12/e64553/e64553.png) `#e64553` |
| Ciência (Teal) | ![](https://placehold.co/12x12/81c8be/81c8be.png) `#81c8be` | ![](https://placehold.co/12x12/179299/179299.png) `#179299` |
| Marca pessoal (Salmão) | ![](https://placehold.co/12x12/975f55/975f55.png) `#975f55` | ![](https://placehold.co/12x12/b8695b/b8695b.png) `#b8695b` |

O terminal fica **sempre em Frappé**, igual ao meu kitty. 🐱

---

## ✅ Requisitos da atividade (UNINTER)

- [x] Single Page Website com navegação por âncoras e menu fixo
- [x] Seções Sobre Mim, Formação, Portfólio e Contato (e mais quatro extras)
- [x] Formulário com nome, e-mail e mensagem, validado em JavaScript
- [x] **Envio real** para banco de dados, com confirmação visual
- [x] Menu responsivo (hamburger) e layout mobile
- [x] Alternância de tema claro/escuro
- [x] HTML5 semântico, código comentado e **sem frameworks** de CSS ou JS
- [x] Publicado no GitHub Pages

---

## 📜 Licença

Distribuído sob a licença **MIT**. Veja [`LICENSE`](LICENSE).

<div align="center">
<br>

```fish
eldermf@jarwis ~> echo "Feito com ♥ no Arch Linux / CachyOS · fish 4.9.3 · Catppuccin Frappé"
```

**Elder M. Fouraux** · 2026 · [github.com/eldermf](https://github.com/eldermf) · [linkedin.com/in/elder-m-fouraux](https://www.linkedin.com/in/elder-m-fouraux/)

</div>
