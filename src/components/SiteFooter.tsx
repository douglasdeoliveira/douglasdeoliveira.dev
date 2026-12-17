import Link from "next/link";

export const LINKEDIN = "https://www.linkedin.com/in/douglasoliveiraa/";
export const GITHUB = "https://github.com/douglasdeoliveira";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="wordmark" aria-hidden="true">Douglas <span>de Oliveira</span></p>
        <div className="footer-meta">
          <span>Engenharia de Software</span>
          <nav aria-label="Rodapé">
            <Link className="link" href="/privacidade">Privacidade</Link>
            <a className="link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="link" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
