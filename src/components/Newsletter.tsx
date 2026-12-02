"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  return (
    <div className="newsletter">
      <h2>Novedades de KAR</h2>
      <p>Solicita por correo las novedades de la colección.</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          window.location.href =
            "mailto:contacto@kar.pe?subject=Novedades%20de%20KAR&body=" +
            encodeURIComponent("Me gustaría recibir las novedades de KAR en " + email.trim() + ".");
        }}
      >
        <label className="sr-only" htmlFor="newsletter-email">
          Tu correo electrónico
        </label>
        <input
          id="newsletter-email"
          required
          type="email"
          autoComplete="email"
          placeholder="Tu correo electrónico"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button aria-label="Solicitar novedades por correo" title="Solicitar novedades por correo">
          <ArrowUpRight size={22} />
        </button>
      </form>
    </div>
  );
}
