import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Política de privacidade · Douglas de Oliveira",
  description: "Quais dados este site coleta quando você entra em contato, para que servem e como pedir a exclusão.",
};

const EMAIL = "contato@douglasoliveira.dev.br";

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export default function Privacy() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="header">
        <nav aria-label="Principal" className="wrap nav">
          <Link href="/" className="brand">Douglas de Oliveira</Link>
          <Link className="btn btn-secondary btn-small" href="/#contato">Vamos conversar</Link>
        </nav>
      </header>

      <main id="conteudo" className="wrap legal">
        <h1 className="h2">Política de privacidade</h1>
        <p className="mono">Última atualização: 17 de dezembro de 2026</p>
        <p className="lead">
          Uso os dados que você me envia para responder o seu contato. Não vendo, não mando newsletter e não uso para publicidade.
        </p>

        <h2 className="h3">Quem cuida dos seus dados</h2>
        <p>
          Eu, Douglas de Oliveira, sou o responsável (controlador) pelos dados tratados neste site, nos termos da Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018). Para qualquer assunto sobre privacidade, escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>

        <h2 className="h3">O que eu recebo e para quê</h2>
        <ul>
          <li><strong>Formulário de contato:</strong> nome, e-mail, a mensagem e, se você quiser informar, o seu WhatsApp e a faixa de investimento. Uso para entender o seu projeto e responder por e-mail ou, se você deixou o número, pelo WhatsApp. A base legal são os procedimentos preliminares a um contrato, feitos a seu pedido (art. 7º, V).</li>
          <li><strong>E-mail direto:</strong> o seu endereço e o que você escrever, com a mesma finalidade e a mesma base legal.</li>
          <li><strong>Proteção contra spam:</strong> o Cloudflare Turnstile analisa sinais técnicos, como endereço IP e dados do navegador, para distinguir pessoas de robôs. A base legal é o legítimo interesse em proteger o site (art. 7º, IX).</li>
          <li><strong>Estatísticas de visita:</strong> o Vercel Web Analytics conta as visitas de forma anônima, sem cookies de terceiros. Uso para saber quais partes do site funcionam, com base no legítimo interesse (art. 7º, IX).</li>
        </ul>
        <p>Por favor, não envie dados sensíveis, senhas ou informações confidenciais pelo formulário.</p>

        <h2 className="h3">Serviços que participam</h2>
        <p>Para o site funcionar, estes serviços tratam dados em meu nome ou conforme as próprias políticas:</p>
        <ul>
          <li><External href="https://vercel.com/legal/privacy-policy">Vercel</External>: hospedagem do site e estatísticas.</li>
          <li><External href="https://www.cloudflare.com/privacypolicy/">Cloudflare</External>: domínio, encaminhamento do e-mail e proteção contra spam (<External href="https://www.cloudflare.com/turnstile-privacy-policy/">política do Turnstile</External>).</li>
          <li><External href="https://resend.com/legal/privacy-policy">Resend</External>: envio da mensagem do formulário.</li>
          <li><External href="https://proton.me/legal/privacy">Proton</External>: caixa de e-mail onde leio e respondo.</li>
          <li><External href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp</External>: só se você informar o número e a conversa seguir por lá.</li>
        </ul>
        <p>Esses serviços podem guardar ou processar dados fora do Brasil. Fora isso, só compartilho os seus dados se a lei exigir.</p>

        <h2 className="h3">Por quanto tempo guardo</h2>
        <p>
          Este site não tem banco de dados: a mensagem vira um e-mail. Guardo a conversa, inclusive a do WhatsApp, enquanto ela for útil para responder você ou para um projeto em andamento e, depois disso, só pelo tempo que a lei exigir. Você pode pedir a exclusão antes.
        </p>

        <h2 className="h3">Seus direitos</h2>
        <p>
          Você pode pedir a confirmação de que trato seus dados, acesso, correção, portabilidade, informações sobre o compartilhamento e exclusão, além de se opor ao tratamento. Basta escrever para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Se achar que não resolvi, você também pode procurar a <External href="https://www.gov.br/anpd/pt-br">Autoridade Nacional de Proteção de Dados (ANPD)</External>.
        </p>

        <h2 className="h3">Mudanças nesta política</h2>
        <p>Se algo mudar, atualizo esta página e a data no topo.</p>
      </main>

      <SiteFooter />
    </>
  );
}
