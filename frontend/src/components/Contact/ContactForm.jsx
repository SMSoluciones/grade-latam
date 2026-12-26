import { useState } from "react";

import { useLocation } from "react-router-dom";

const fields = [
  { name: "name", label: "Nombre completo", autoComplete: "name", required: true },
  { name: "email", label: "Correo electrónico", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Teléfono", type: "tel", autoComplete: "tel" },
  { name: "profession", label: "Profesión", autoComplete: "organization-title" },
];

function draft(form) {
  const values = new FormData(form);
  const subject = values.get("topic").trim() || "Consulta a GRADE LATAM";
  const signature = fields.flatMap(({ name, label }) => {
    const value = values.get(name).trim();
    return value ? [label + ": " + value] : [];
  });
  const body = [values.get("message").trim(), "", ...signature].join("\r\n");
  return { subject, body };
}

export default function ContactForm({ address }) {
  const { state } = useLocation();
  const [status, setStatus] = useState("");

  function openMail(event) {
    event.preventDefault();
    const { subject, body } = draft(event.currentTarget);
    setStatus("Completá el envío en tu app de correo. Si no se abre, copiá el mensaje y envialo a " + address + ".");
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function copyMessage(event) {
    const { subject, body } = draft(event.currentTarget.form);
    try {
      await navigator.clipboard.writeText(subject + "\n\n" + body);
      setStatus("Mensaje copiado. Pegalo en un correo para " + address + ".");
    } catch {
      setStatus("No se pudo copiar. Seleccioná el texto del mensaje para copiarlo manualmente.");
    }
  }

  return (
    <form onSubmit={openMail} onInput={() => setStatus("")} aria-labelledby="contact-form-heading"
      className="contact-enter contact-form glass-panel grid min-w-0 gap-5 rounded-[28px] p-5 sm:p-8 xl:p-10">
      <h2 id="contact-form-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Tu consulta</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(({ label, ...props }) => (
          <label key={props.name}>
            {label} {!props.required && <span>(opcional)</span>}
            <input className="theme-input" {...props} pattern={props.name === "name" ? ".*\\S.*" : undefined} />
          </label>
        ))}
      </div>
      <label>
        Área de interés <span>(opcional)</span>
        <input name="topic" defaultValue={state?.eventTitle ?? ""} className="theme-input" placeholder="Cursos, eventos, investigación…" />
      </label>
      <label>
        Mensaje
        <textarea name="message" required rows={4} className="theme-input min-h-28 resize-y"
          onChange={e => e.target.setCustomValidity(e.target.value.trim() ? "" : "Escribí tu consulta.")}
          placeholder="¿En qué podemos ayudarte?" />
      </label>
      <div className="border-t border-[var(--panel-border)] pt-5">
        <div className="flex flex-col-reverse items-center justify-between gap-2 sm:flex-row">
          <button type="button" onClick={copyMessage} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold hover:underline">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="8" y="8" width="13" height="13" rx="3" /><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
            </svg>
            Copiar mensaje
          </button>
          <button type="submit" className="group flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#1461bf] px-6 font-semibold text-white shadow-md transition-colors hover:bg-[#104f9e] sm:w-auto">
            Abrir correo
            <svg aria-hidden="true" className="motion-safe:transition-transform group-hover:translate-x-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>
        <p role="status" className="text-muted mt-3 text-sm leading-relaxed">{status || "Podés revisar el borrador antes de enviarlo desde tu app de correo."}</p>
      </div>
    </form>
  );
}
