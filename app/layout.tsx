import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AULA DIGITAL | Aprende, practica y alcanza tus metas",
  description: "Plataforma educativa de apoyo desde Inicial hasta Bachillerato."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>
    <header className="topbar"><div className="container nav">
      <Link href="/" className="brand">📚 AULA DIGITAL</Link>
      <nav className="nav">
        <Link href="/niveles">Niveles</Link><Link href="/biblioteca">Biblioteca</Link>
        <Link href="/videos">Videos</Link><Link href="/juegos">Juegos</Link>
        <Link href="/login">Ingresar</Link>
      </nav>
    </div></header>
    {children}
    <footer><div className="container">
      <strong>AULA DIGITAL</strong><p>Aprender, practicar y crecer.</p>
      <small>Plataforma educativa independiente. Sus reconocimientos no sustituyen títulos oficiales.</small>
    </div></footer>
  </body></html>;
}