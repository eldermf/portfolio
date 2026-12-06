/* ══════════════════════════════════════════════════════════════════
   File        : supabase/functions/notificar-contato/index.ts
   Project     : Elder M. Fouraux — Personal Portfolio
   Author      : eldermf
   Description : Edge Function called by the database trigger
                 `contatos_notificar` after each new contact message.
                 It claims the row once (notificado_em IS NULL), then
                 sends an e-mail (Gmail SMTP, port 465), a Telegram
                 message (Bot API) and a WhatsApp message (CallMeBot).
                 Each channel is optional: if its secrets are missing
                 it is simply skipped.
   Secrets     : GMAIL_USER, GMAIL_APP_PASSWORD, NOTIFY_EMAILS,
                 TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID,
                 WHATSAPP_PHONE, CALLMEBOT_APIKEY
                 (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are built in)
   Version     : 1.1.0 (2026-12)
   ══════════════════════════════════════════════════════════════════ */

import nodemailer from "npm:nodemailer@6.9.16";

const env = (k: string) => Deno.env.get(k) ?? "";
const SB_URL = env("SUPABASE_URL");
const SB_KEY = env("SUPABASE_SERVICE_ROLE_KEY");

const ASSUNTOS: Record<string, string> = {
  oportunidade: "Oportunidade de trabalho / estágio",
  freelance: "Projeto freelance",
  academico: "Pesquisa ou parceria acadêmica",
  linux: "Linux, ricing & afins",
  outro: "Outro assunto",
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

type Contato = { id: string; nome: string; email: string; assunto: string; mensagem: string; criado_em: string };

/** Marca a mensagem como notificada; só devolve a linha na primeira vez. */
async function claim(id: string): Promise<Contato | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const r = await fetch(`${SB_URL}/rest/v1/contatos?id=eq.${id}&notificado_em=is.null`, {
    method: "PATCH",
    headers: {
      apikey: SB_KEY,
      Authorization: `Bearer ${SB_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify({ notificado_em: new Date().toISOString() }),
  });
  if (!r.ok) throw new Error(`claim falhou: HTTP ${r.status}`);
  const rows = await r.json();
  return rows[0] ?? null;
}

async function sendEmail(c: Contato) {
  const user = env("GMAIL_USER").trim(), to = env("NOTIFY_EMAILS").trim();
  const pass = env("GMAIL_APP_PASSWORD").replace(/\s+/g, ""); // o Google exibe a senha com espaços
  if (!user || !pass || !to) return "e-mail: secrets ausentes (ignorado)";
  const tx = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
  const quando = new Date(c.criado_em).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
  await tx.sendMail({
    from: `"Portfólio eldermf" <${user}>`,
    to,
    replyTo: `"${c.nome.replace(/"/g, "")}" <${c.email}>`,
    subject: `📨 Portfólio: ${ASSUNTOS[c.assunto] ?? c.assunto} — ${c.nome}`,
    text: `Nova mensagem no portfólio\n\nNome: ${c.nome}\nE-mail: ${c.email}\nAssunto: ${ASSUNTOS[c.assunto] ?? c.assunto}\nData: ${quando}\n\n${c.mensagem}\n`,
    html: `<div style="font-family:system-ui,sans-serif;background:#303446;color:#c6d0f5;padding:24px;border-radius:12px;max-width:600px">
      <h2 style="margin:0 0 12px;color:#8caaee">📨 Nova mensagem no portfólio</h2>
      <p style="margin:4px 0"><b style="color:#ca9ee6">Nome:</b> ${esc(c.nome)}</p>
      <p style="margin:4px 0"><b style="color:#ca9ee6">E-mail:</b> <a style="color:#99d1db" href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
      <p style="margin:4px 0"><b style="color:#ca9ee6">Assunto:</b> ${esc(ASSUNTOS[c.assunto] ?? c.assunto)}</p>
      <p style="margin:4px 0"><b style="color:#ca9ee6">Data:</b> ${esc(quando)}</p>
      <div style="margin-top:16px;padding:16px;background:#292c3c;border-left:4px solid #a6d189;border-radius:8px;white-space:pre-wrap">${esc(c.mensagem)}</div>
      <p style="margin-top:16px;font-size:12px;color:#838ba7">Responda este e-mail para falar direto com o remetente.</p>
    </div>`,
  });
  return "e-mail: enviado";
}

async function sendTelegram(c: Contato) {
  const token = env("TELEGRAM_BOT_TOKEN").trim(), chat = env("TELEGRAM_CHAT_ID").trim();
  if (!token || !chat) return "telegram: secrets ausentes (ignorado)";
  const msg = c.mensagem.length > 3000 ? c.mensagem.slice(0, 3000) + "…" : c.mensagem;
  const text =
    `📨 <b>Novo contato no portfólio</b>\n\n` +
    `<b>Nome:</b> ${esc(c.nome)}\n<b>E-mail:</b> ${esc(c.email)}\n` +
    `<b>Assunto:</b> ${esc(ASSUNTOS[c.assunto] ?? c.assunto)}\n\n${esc(msg)}`;
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true }),
  });
  const j = await r.json();
  if (!j.ok) throw new Error(`Telegram: ${j.description ?? r.status}`);
  return "telegram: enviado";
}

async function sendWhatsApp(c: Contato) {
  const phone = env("WHATSAPP_PHONE"), key = env("CALLMEBOT_APIKEY");
  if (!phone || !key) return "whatsapp: secrets ausentes (ignorado)";
  const msg = c.mensagem.length > 500 ? c.mensagem.slice(0, 500) + "…" : c.mensagem;
  const text = `📨 *Novo contato no portfólio*\n*Nome:* ${c.nome}\n*E-mail:* ${c.email}\n*Assunto:* ${ASSUNTOS[c.assunto] ?? c.assunto}\n\n${msg}`;
  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(key)}`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`CallMeBot HTTP ${r.status}`);
  await r.text();
  return "whatsapp: enviado";
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  try {
    const { id } = await req.json();
    const contato = await claim(String(id ?? ""));
    if (!contato) return new Response(JSON.stringify({ ok: true, skipped: true }), { headers: { "Content-Type": "application/json" } });
    const results = await Promise.allSettled([sendEmail(contato), sendTelegram(contato), sendWhatsApp(contato)]);
    const report = results.map((r) => (r.status === "fulfilled" ? r.value : `erro: ${r.reason}`));
    console.log(JSON.stringify({ id: contato.id, report }));
    return new Response(JSON.stringify({ ok: true, report }), { headers: { "Content-Type": "application/json" } });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ ok: false }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
});
