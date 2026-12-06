-- ══════════════════════════════════════════════════════════════════
-- File        : supabase/schema.sql
-- Project     : Elder M. Fouraux — Personal Portfolio
-- Author      : eldermf <eldermf@bsd.com.br>
-- Description : Contact-form storage for the portfolio (Supabase /
--               PostgreSQL 17). Anonymous visitors may only INSERT;
--               reading, updating and deleting require the dashboard
--               (service role). Includes a simple anti-spam trigger.
-- Project ref : byflpfdwmubvufaettii (portfolio-eldermf, sa-east-1)
-- Version     : 1.0.0 (2026-12)
-- ══════════════════════════════════════════════════════════════════

create table public.contatos (
  id          uuid primary key default gen_random_uuid(),
  nome        text not null check (char_length(btrim(nome)) between 2 and 120),
  email       text not null check (char_length(email) <= 254 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  assunto     text not null default 'outro'
              check (assunto in ('oportunidade','freelance','academico','linux','outro')),
  mensagem    text not null check (char_length(btrim(mensagem)) between 10 and 5000),
  idioma      text default 'pt-BR' check (char_length(idioma) <= 16),
  pagina      text check (char_length(pagina) <= 300),
  lido        boolean not null default false,
  respondido  boolean not null default false,
  criado_em   timestamptz not null default now()
);

comment on table public.contatos is 'Mensagens do formulário de contato de eldermf.github.io/portfolio';

create index contatos_criado_em_idx on public.contatos (criado_em desc);
create index contatos_email_idx     on public.contatos (lower(email), criado_em desc);

alter table public.contatos enable row level security;

-- Visitantes anônimos só podem INSERIR (nunca ler, alterar ou apagar)
revoke all on public.contatos from anon, authenticated;
grant insert (nome, email, assunto, mensagem, idioma, pagina) on public.contatos to anon, authenticated;

create policy "visitantes podem enviar mensagem"
  on public.contatos for insert
  to anon, authenticated
  with check (lido = false and respondido = false);

-- Anti-spam: no máximo 3 mensagens por e-mail a cada 10 minutos
create or replace function public.contatos_limite_envio()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.email := lower(btrim(new.email));
  new.nome  := btrim(new.nome);
  if (select count(*) from public.contatos c
       where c.email = new.email
         and c.criado_em > now() - interval '10 minutes') >= 3 then
    raise exception 'Muitas mensagens enviadas. Tente novamente em alguns minutos.'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;

revoke execute on function public.contatos_limite_envio() from public, anon, authenticated;

create trigger contatos_limite_envio_trg
  before insert on public.contatos
  for each row execute function public.contatos_limite_envio();

-- ── Consultas úteis (rodar no SQL Editor do painel) ─────────────────
-- Mensagens não lidas:
--   select criado_em, nome, email, assunto, mensagem
--     from public.contatos where not lido order by criado_em desc;
-- Marcar como lida:
--   update public.contatos set lido = true where id = '<uuid>';

-- ══════════════════════════════════════════════════════════════════
-- v1.1 — Notificação de novas mensagens (e-mail + WhatsApp)
-- Gatilho AFTER INSERT → pg_net → Edge Function `notificar-contato`
-- (código em supabase/functions/notificar-contato/index.ts).
-- Só o id viaja na chamada; a função busca a linha com a service role
-- e marca `notificado_em`, então cada mensagem é avisada uma única vez.
-- ══════════════════════════════════════════════════════════════════
create extension if not exists pg_net with schema extensions;

alter table public.contatos add column notificado_em timestamptz;

-- (a função contatos_limite_envio também passou a limitar 30 mensagens/hora no total)

create or replace function public.contatos_notificar()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform net.http_post(
    url     := 'https://byflpfdwmubvufaettii.supabase.co/functions/v1/notificar-contato',
    body    := jsonb_build_object('id', new.id),
    headers := '{"Content-Type":"application/json"}'::jsonb,
    timeout_milliseconds := 10000
  );
  return new;
end;
$$;

revoke execute on function public.contatos_notificar() from public, anon, authenticated;

create trigger contatos_notificar_trg
  after insert on public.contatos
  for each row execute function public.contatos_notificar();
