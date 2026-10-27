import Image from "next/image";
import logo from "./Logo_agente.png";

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

        <form className="login-form">
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Correo electrónico"
            aria-label="Correo electrónico"
            autoComplete="username"
            required
          />

          <input
            type="password"
            name="password"
            className="form-control"
            placeholder="Contraseña"
            aria-label="Contraseña"
            autoComplete="current-password"
            required
          />

          <button type="submit" className="btn login-button">
            ENTRAR
          </button>
        </form>

        <p className="login-footer">Solo personal autorizado.</p>
      </section>
    </main>
  );
}