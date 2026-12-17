"use server";

import { formatPhone, isPhone } from "@/lib/phone";

export type ContactFields = { name: string; email: string; whatsapp: string; message: string; budget: string };
export type ContactState = { status: "idle" | "sent" | "error"; message?: string; fields?: ContactFields };

const BUDGETS = ["Até R$ 15 mil", "R$ 15–50 mil", "Acima de R$ 50 mil", "Ainda não sei"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FALLBACK = "escreva para contato@douglasoliveira.dev.br.";
const UNAVAILABLE = `O envio está indisponível agora. Por favor, ${FALLBACK}`;

async function verifyTurnstile(secret: string, token: string): Promise<boolean> {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
  });
  const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
  if (!data.success) console.warn("[contato] Turnstile recusou:", data["error-codes"]);
  return data.success === true;
}

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  const email = String(form.get("email") ?? "").trim().slice(0, 200);
  const whatsapp = formatPhone(String(form.get("whatsapp") ?? ""));
  const message = String(form.get("message") ?? "").trim().slice(0, 5000);
  const budgetRaw = String(form.get("budget") ?? "");
  const budget = BUDGETS.includes(budgetRaw) ? budgetRaw : "não informado";
  // Devolvido nos erros para o formulário não perder o que a pessoa escreveu.
  const fields = { name, email, whatsapp, message, budget: budgetRaw };

  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return { status: "error", fields, message: "Preencha nome, um e-mail válido e conte um pouco sobre o projeto." };
  }
  if (whatsapp && !isPhone(whatsapp)) {
    return { status: "error", fields, message: "O WhatsApp parece incompleto. Informe DDD e número ou deixe em branco." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!apiKey || !secret) {
    // Sem chaves só passa fora de produção, para o formulário funcionar em desenvolvimento.
    if (process.env.NODE_ENV !== "production") {
      console.info("[contato] chaves ausentes; mensagem não enviada:", { name, email, budget });
      return { status: "sent" };
    }
    console.error("[contato] faltam variáveis:", { RESEND_API_KEY: !!apiKey, TURNSTILE_SECRET_KEY: !!secret });
    return { status: "error", fields, message: UNAVAILABLE };
  }

  try {
    if (!(await verifyTurnstile(secret, String(form.get("cf-turnstile-response") ?? "")))) {
      return { status: "error", fields, message: `A verificação anti-spam não terminou. Espere alguns segundos e envie de novo, ou ${FALLBACK}` };
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Site <site@douglasoliveira.dev.br>",
        to: [process.env.CONTACT_TO ?? "contato@douglasoliveira.dev.br"],
        reply_to: email,
        subject: `Novo contato: ${name}`,
        text: `Nome: ${name}\nE-mail: ${email}\nWhatsApp: ${whatsapp || "não informado"}\nInvestimento: ${budget}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      console.error("[contato] Resend respondeu", res.status, await res.text());
      return { status: "error", fields, message: UNAVAILABLE };
    }
    return { status: "sent" };
  } catch (error) {
    console.error("[contato] falha de rede:", error);
    return { status: "error", fields, message: UNAVAILABLE };
  }
}
