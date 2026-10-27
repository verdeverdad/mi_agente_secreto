import Image from "next/image";
import logo from "./Logo_agente.png";
import LoginForm from "./login-form";

export default function Home() {
  return (
    <main className="login-page">
      <section className="login-card">
        <Image
          src={logo}
          alt="Logo de Agente Secreto"
          width={250}
          height={200}
          priority
          className="login-logo"
        />

        <h1>AGENTE SECRETO</h1>
        <p className="login-subtitle">Acceso restringido</p>
        <LoginForm />
        <p className="login-footer">Solo personal autorizado.</p>
      </section>
    </main>
  );
}